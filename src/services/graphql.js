import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
import { appBaseUrl } from "../utils/appConfig.js";

export const client = new ApolloClient({
  link: new HttpLink({ uri: `${appBaseUrl}graphql` }),
  cache: new InMemoryCache(),
});
