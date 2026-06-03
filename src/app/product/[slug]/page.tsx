import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, BadgeCheck } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { ProductDetail } from "@/components/product/ProductDetail";
import { ProductCard } from "@/components/product/ProductCard";
import { Rating } from "@/components/ui/Rating";
import { JsonLd } from "@/components/seo/JsonLd";
import { PRODUCTS, getProduct, getRelated } from "@/data/products";
import { reviewsForProduct } from "@/data/reviews";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: `${product.name} Stone Carpet Kit`,
    description: product.description,
    openGraph: { images: [product.image] },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const reviews = reviewsForProduct(product.id);
  const related = getRelated(product);

  const base = `https://${SITE.domain}`;
  const priceValidUntil = `${new Date().getFullYear() + 1}-12-31`;
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.name} ${product.collection}`,
    description: product.description,
    image: `${base}${product.image}`,
    sku: product.id,
    brand: { "@type": "Brand", name: SITE.name },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    offers: {
      "@type": "Offer",
      price: product.pricePerM2,
      priceCurrency: SITE.currency.code,
      priceValidUntil,
      availability: "https://schema.org/InStock",
      url: `${base}/product/${product.slug}`,
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: 0,
          currency: SITE.currency.code,
        },
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "GB",
        },
      },
    },
    review: reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      datePublished: r.date,
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: 5,
        worstRating: 1,
      },
      name: r.title,
      reviewBody: r.body,
    })),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: base },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${base}/shop` },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${base}/product/${product.slug}`,
      },
    ],
  };

  return (
    <div className="pb-24 pt-8">
      <JsonLd data={[productJsonLd, breadcrumbJsonLd]} />
      <Container>
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-1.5 text-xs text-faint">
          <Link href="/" className="hover:text-fg">
            Home
          </Link>
          <ChevronRight width={13} height={13} />
          <Link href="/shop" className="hover:text-fg">
            Shop
          </Link>
          <ChevronRight width={13} height={13} />
          <span className="text-muted">{product.name}</span>
        </nav>

        <ProductDetail product={product} />

        {/* Details grid */}
        <div className="mt-20 grid gap-12 border-t border-line pt-16 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">About this kit</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-muted">
              {product.longDescription.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-8">
              <h3 className="text-sm font-bold uppercase tracking-[0.14em]">
                What&apos;s in the box
              </h3>
              <div className="mt-4 overflow-hidden rounded-md border border-line bg-surface">
                <div className="relative aspect-[3/2]">
                  <Image
                    src="/products/kit-mockup.png"
                    alt={`THINK FORTE Stone Carpet System kit - ${product.name}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <p className="px-4 py-3 text-xs text-faint">
                  Every {product.name} kit ships complete - aggregate, binder,
                  hardener, primer and your step-by-step guide.
                </p>
              </div>
              <ul className="mt-5 space-y-2.5">
                {product.whatsIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <BadgeCheck
                      width={17}
                      height={17}
                      className="mt-0.5 shrink-0 text-accent"
                    />
                    <span className="text-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em]">
              Specifications
            </h3>
            <dl className="mt-5 divide-y divide-line border-y border-line">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center justify-between py-3.5 text-sm"
                >
                  <dt className="text-muted">{spec.label}</dt>
                  <dd className="font-medium">{spec.value}</dd>
                </div>
              ))}
              <div className="flex items-center justify-between py-3.5 text-sm">
                <dt className="text-muted">Price</dt>
                <dd className="font-medium">
                  {product.pricePerM2.toLocaleString("en-GB", {
                    style: "currency",
                    currency: "GBP",
                    maximumFractionDigits: 0,
                  })}{" "}
                  per m²
                </dd>
              </div>
            </dl>

            <div className="mt-8 rounded-md border border-line bg-surface p-6 text-sm leading-relaxed text-muted">
              <p className="font-semibold text-fg">Priced by the square metre</p>
              <p className="mt-2">
                No fixed pack sizes. Enter the exact area you need above and we
                build your kit to match - aggregate, binder and primer included.
              </p>
            </div>
          </div>
        </div>

        {/* Reviews */}
        {reviews.length > 0 && (
          <div className="mt-20 border-t border-line pt-16">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-2xl font-bold">Customer reviews</h2>
              <Rating value={product.rating} count={product.reviewCount} />
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {reviews.map((review) => (
                <figure
                  key={review.id}
                  className="rounded-md border border-line bg-surface p-6"
                >
                  <Rating value={review.rating} showValue={false} />
                  <p className="mt-4 font-semibold">{review.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {review.body}
                  </p>
                  <figcaption className="mt-4 flex items-center gap-2 text-sm">
                    <span className="font-medium">{review.author}</span>
                    <span className="text-faint">- {review.location}</span>
                    {review.verified && (
                      <span className="ml-auto inline-flex items-center gap-1 text-xs text-accent">
                        <BadgeCheck width={14} height={14} /> Verified
                      </span>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* Related */}
        <div className="mt-20 border-t border-line pt-16">
          <h2 className="text-2xl font-bold">More finishes you&apos;ll love</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
