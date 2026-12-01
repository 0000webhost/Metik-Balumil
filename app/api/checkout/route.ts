import { NextResponse } from 'next/server';
import { MercadoPagoConfig, Preference } from 'mercadopago';
import { supabaseAdmin } from '@/lib/server';

type RequestedLine = { id: string; quantity: number };
type CheckoutItem = {
  id: string;
  title: string;
  quantity: number;
  currency_id: 'MXN';
  unit_price: number;
};

export async function POST(req: Request) {
  try {
    const token = process.env.MERCADOPAGO_ACCESS_TOKEN;
    let siteUrl = process.env.NEXT_PUBLIC_SITE_URL || '';
    while (siteUrl.endsWith('/')) {
      siteUrl = siteUrl.slice(0, -1);
    }

    if (!token || !siteUrl) {
      return NextResponse.json(
        { error: 'El pago todavía no está configurado. Agrega las credenciales de Mercado Pago.' },
        { status: 503 }
      );
    }

    const body = await req.json();
    const requested: RequestedLine[] = Array.isArray(body.items) ? body.items : [];
    const customer = body.customer ?? {};

    const customerName = String(customer.name ?? '').trim();
    const customerEmail = String(customer.email ?? '').trim().toLowerCase();
    const customerPhone = String(customer.phone ?? '').trim();
    const address = String(customer.address ?? '').trim();
    const country = String(customer.country ?? '').trim();
    const city = String(customer.city ?? '').trim();
    const postalCode = String(customer.postal_code ?? '').trim();

    if (
      !customerName ||
      !/^\S+@\S+\.\S+$/.test(customerEmail) ||
      !customerPhone ||
      !address ||
      !country
    ) {
      return NextResponse.json(
        { error: 'Completa tus datos de contacto y envío.' },
        { status: 400 }
      );
    }

    if (requested.length === 0 || requested.length > 30) {
      return NextResponse.json({ error: 'Carrito inválido.' }, { status: 400 });
    }

    const db = supabaseAdmin();
    if (!db) {
      return NextResponse.json(
        { error: 'La tienda todavía no está conectada a la base de datos.' },
        { status: 503 }
      );
    }

    const ids = requested.map((line) => String(line.id));
    const { data: catalog, error: catalogError } = await db
      .from('products')
      .select('id,name,price_mxn,stock,active')
      .in('id', ids);

    if (catalogError) throw catalogError;

    const items: CheckoutItem[] = requested.map((line) => {
      const product = catalog?.find((entry) => entry.id === line.id && entry.active);
      const quantity = Math.max(1, Math.min(20, Math.floor(Number(line.quantity) || 1)));

      if (!product || Number(product.stock) < quantity) {
        throw new Error('Una pieza ya no está disponible en la cantidad solicitada. Actualiza tu carrito.');
      }

      const unitPrice = Number(product.price_mxn);
      if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
        throw new Error('Una pieza tiene un precio inválido. Contacta a la tienda.');
      }

      return {
        id: String(product.id),
        title: product.name?.es || 'Pieza artesanal',
        quantity,
        currency_id: 'MXN',
        unit_price: unitPrice,
      };
    });

    const totalMxn = items.reduce(
      (sum: number, item: CheckoutItem) => sum + item.quantity * item.unit_price,
      0
    );

    const client = new MercadoPagoConfig({ accessToken: token });
    const preference = new Preference(client);
    const result = await preference.create({
      body: {
        items: items,
        payer: {
          name: customerName,
          email: customerEmail,
          phone: { number: customerPhone },
        },
        metadata: {
          customer_name: customerName,
          customer_email: customerEmail,
          customer_phone: customerPhone,
          shipping_address: address,
          shipping_city: city,
          shipping_postal_code: postalCode,
          shipping_country: country,
        },
        back_urls: {
          success: `${siteUrl}/compra/confirmada`,
          failure: `${siteUrl}/compra/error`,
          pending: `${siteUrl}/compra/pendiente`,
        },
        auto_return: 'approved',
        notification_url: `${siteUrl}/api/webhook/mercadopago`,
        statement_descriptor: 'JMETIK BALAMIL',
      },
    });

    if (result.id) {
      const { error: orderError } = await db.from('orders').insert({
        provider: 'mercadopago',
        provider_preference_id: result.id,
        status: 'pending',
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        shipping_address: {
          address,
          city,
          postal_code: postalCode,
          country,
        },
        shipping_country: country,
        currency: 'MXN',
        items,
        total_mxn: totalMxn,
      });

      if (orderError) {
        console.error('No se pudo guardar la orden:', orderError);
      }
    }

    return NextResponse.json({ id: result.id, init_point: result.init_point });
  } catch (error) {
    console.error('checkout route:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'No fue posible iniciar el pago.' },
      { status: 500 }
    );
  }
}
