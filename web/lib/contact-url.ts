type PropertyInquiry = {
  id: string;
  title: string;
};

export function buildPropertyInquiryUrl(property: PropertyInquiry): string {
  const params = new URLSearchParams({
    property: property.id,
    propertyTitle: property.title,
  });

  return `/contact?${params.toString()}#contact-form`;
}

/** Contact-form link with the inquiry type preselected (e.g. "Leasing space"). */
export function buildInquiryUrl({ type, propertyId, propertyTitle }: {
  type?: string;
  propertyId?: string;
  propertyTitle?: string;
}): string {
  const params = new URLSearchParams();
  if (type) params.set('type', type);
  if (propertyId) params.set('property', propertyId);
  if (propertyTitle) params.set('propertyTitle', propertyTitle);
  const query = params.toString();
  return `/contact${query ? `?${query}` : ''}#contact-form`;
}
