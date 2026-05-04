import { Helmet } from 'react-helmet-async';

export function SEO() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Plumber"],
    "name": "D R Plumbing",
    "image": "https://i.imgur.com/I9w4xFo.png",
    "telephone": "+19728295137",
    "email": "admin@dr-plumbing.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "3535 Firewheel Dr",
      "addressLocality": "Flower Mound",
      "addressRegion": "TX",
      "postalCode": "75028",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 33.0146,
      "longitude": -97.0970
    },
    "url": "https://dr-plumbing.com",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "179"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59"
      }
    ],
    "priceRange": "$$",
    "areaServed": [
      { "@type": "City", "name": "Flower Mound" },
      { "@type": "City", "name": "Denton" },
      { "@type": "City", "name": "Lewisville" },
      { "@type": "City", "name": "Highland Village" },
      { "@type": "City", "name": "Carrollton" },
      { "@type": "City", "name": "Grapevine" },
      { "@type": "City", "name": "Roanoke" },
      { "@type": "City", "name": "The Colony" },
      { "@type": "City", "name": "Plano" },
      { "@type": "City", "name": "Argyle" },
      { "@type": "City", "name": "Lantana" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Do you offer 24/7 emergency plumbing services?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we are open 24 hours a day for any plumbing emergencies in Flower Mound, Denton County and surrounding areas. We do not charge an after-hours fee."
        }
      },
      {
        "@type": "Question",
        "name": "Are your plumbers paid on commission?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. Our plumbers are not commission-based. We provide honest, upfront pricing so you know exactly what to expect before we begin."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide free estimates?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, we offer free estimates for all our plumbing services."
        }
      }
    ]
  };

  return (
    <Helmet>
      <title>D R Plumbing | 24/7 Plumber in Flower Mound, TX</title>
      <meta name="description" content="Call D R Plumbing for trusted plumbing services in Flower Mound, TX. Water heaters, slab leaks, drain cleaning, sewer services, gas lines, emergency plumbing, and more. Free estimates and upfront pricing." />
      <meta property="og:title" content="D R Plumbing | 24/7 Plumber in Flower Mound, TX" />
      <meta property="og:description" content="Call D R Plumbing for trusted plumbing services in Flower Mound, TX. Water heaters, slab leaks, drain cleaning, sewer services, gas lines, emergency plumbing, and more. Free estimates and upfront pricing." />
      <meta property="og:image" content="https://i.imgur.com/I9w4xFo.png" />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json">{JSON.stringify(schema)}</script>
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
    </Helmet>
  );
}
