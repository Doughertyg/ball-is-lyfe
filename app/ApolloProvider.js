import React, { useContext, useRef, useState } from 'react';
import App from './App.jsx';
import { ApolloClient, ApolloProvider, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { AuthProvider, AuthContext } from './context/auth';
import clientConfig from './config';

const httpLink = createHttpLink({
  uri: clientConfig.graphqlUri,
  credentials: 'include'
});

/**
 * Creates the Apollo client exactly once. The access token is read from a ref
 * at request time, so a token refresh does not rebuild the client or wipe
 * the cache.
 */
const ApolloAuthProvider = ({ children }) => {
  const { accessToken } = useContext(AuthContext);
  const tokenRef = useRef(accessToken);
  tokenRef.current = accessToken;

  const [client] = useState(() => {
    const authLink = setContext((_, { headers }) => ({
      headers: {
        ...headers,
        Authorization: tokenRef.current ? `Bearer ${tokenRef.current}` : '',
      },
    }));

    return new ApolloClient({
      link: authLink.concat(httpLink),
      cache: new InMemoryCache(),
    });
  });

  return (
    <ApolloProvider client={client}>
      {children}
    </ApolloProvider>
  );
}

const Providers = () => (
  <AuthProvider>
    <ApolloAuthProvider>
      <App />
    </ApolloAuthProvider>
  </AuthProvider>
);

export default Providers;
