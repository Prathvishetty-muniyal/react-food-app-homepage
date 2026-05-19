import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
} from "@apollo/client";

const apolloClient = new ApolloClient({

  link: new HttpLink({

    uri: "https://www.fabelle.in/graphql",

  }),

  cache: new InMemoryCache(),

});

export default apolloClient;