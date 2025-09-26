import { HttpLink } from 'apollo-angular/http';
import { ApolloClientOptions, InMemoryCache } from '@apollo/client/core';
import { HttpHeaders } from '@angular/common/http';
import { inject } from '@angular/core';

const API_URL = 'https://hjddiwebzzfc5f7r7pqmqb4elq.appsync-api.us-east-1.amazonaws.com/graphql';
const API_KEY = 'da2-zuj5w5q2ffg65omiw6eiebjm4i';

export function createApollo(): ApolloClientOptions<any> {
  const httpLink = inject(HttpLink);

  return {
    link: httpLink.create({
      uri: API_URL,
      headers: new HttpHeaders().set('x-api-key', API_KEY),
    }),
    cache: new InMemoryCache(),
  };
}
