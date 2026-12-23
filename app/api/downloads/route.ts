import fs from 'node:fs/promises';
import path from 'node:path';
import { NextRequest, NextResponse } from 'next/server';
import { productRepository } from '@/lib/catalog/repository';
import { verifyDownloadToken } from '@/lib/domain/downloadToken';

const ASSETS_ROOT = path.resolve(process.cwd(), 'assets', 'downloads');

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token');
  if (!token) {
    return NextResponse.json({ error: 'Missing download token.' }, { status: 400 });
  }

  const verification = verifyDownloadToken(token);
  if (!verification.valid) {
    const status = verification.reason === 'expired' ? 410 : 403;
    return NextResponse.json(
      { error: `Download link is ${verification.reason}.` },
      { status }
    );
  }

  const { productId, orderId, license, locale, exp } = verification.payload;
  const product = productRepository.getById(productId);
  if (!product) {
    return NextResponse.json({ error: 'Referenced product does not exist.' }, { status: 404 });
  }

  // Path-traversal safe lookup if real ZIP bundles are stored under /assets/downloads
  const safeFileName = path.basename(product.assetKey);
  const resolvedPath = path.resolve(ASSETS_ROOT, safeFileName);
  if (resolvedPath.startsWith(ASSETS_ROOT + path.sep)) {
    try {
      const fileBuffer = await fs.readFile(resolvedPath);
      return new NextResponse(fileBuffer, {
        status: 200,
        headers: {
          'Content-Type': 'application/zip',
          'Content-Disposition': `attachment; filename="${safeFileName}"`,
          'Cache-Control': 'private, no-store',
        },
      });
    } catch {
      // Fall through to generated license & asset manifest when binary ZIP is not uploaded yet.
    }
  }

  const copy = product.i18n[locale];
  const manifest = {
    store: 'Dailycious Studio',
    orderId,
    productId: product.id,
    slug: product.slug,
    title: copy.title,
    license,
    formats: product.formats,
    itemCount: product.itemCount,
    included: copy.highlights,
    tokenExpiresAt: new Date(exp * 1000).toISOString(),
    note:
      locale === 'fr'
        ? 'Certificat de licence et manifeste du kit. Ajoutez les archives ZIP dans assets/downloads/ pour diffuser les fichiers binaires.'
        : 'Verified license certificate and kit manifest. Place binary ZIP archives inside assets/downloads/ to stream full media bundles.',
  };

  return new NextResponse(JSON.stringify(manifest, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': `attachment; filename="${product.slug}-${license}-manifest.json"`,
      'Cache-Control': 'private, no-store',
    },
  });
}
