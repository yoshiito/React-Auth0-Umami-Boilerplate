import { useAuth0 } from '@auth0/auth0-react';

export function useAuth() {
  const auth0 = useAuth0();

  return {
    isAuthenticated: auth0.isAuthenticated,
    isLoading: auth0.isLoading,
    user: auth0.user,
    loginWithRedirect: auth0.loginWithRedirect,
    logout: auth0.logout,
    getAccessToken: async () => {
      try {
        return await auth0.getAccessTokenSilently();
      } catch (error) {
        console.error('Error getting access token:', error);
        throw error;
      }
    },
  };
}
