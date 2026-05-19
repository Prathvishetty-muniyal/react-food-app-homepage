import { gql } from "@apollo/client";

export const GET_PRODUCTS = gql`
  query getCategoryProducts(
    $pageSize: Int!
    $currentPage: Int!
    $filters: ProductAttributeFilterInput
    $sort: ProductAttributeSortInput
  ) {
    products(
      pageSize: $pageSize
      currentPage: $currentPage
      filter: $filters
      sort: $sort
    ) {
      items {
        id
        name
        sku
        image {
          url
        }
        price_range {
          minimum_price {
            final_price {
              value
              currency
            }
          }
        }
      }
    }
  }
`;