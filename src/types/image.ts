// Shape of a GraphQL `File` node queried as `{ childImageSharp { gatsbyImageData } }`.
export type ImageFile = GatsbyTypes.Maybe<{
  readonly childImageSharp: GatsbyTypes.Maybe<
    Pick<GatsbyTypes.ImageSharp, 'gatsbyImageData'>
  >;
}>;

export type ImageSlides = GatsbyTypes.Maybe<
  readonly GatsbyTypes.Maybe<{ readonly image: ImageFile }>[]
>;
