import { withAuthenticationRequired } from "react-oidc-context";

export const authGuard = (
  Component: React.ComponentType<never>
): React.FC<never> => {
  return withAuthenticationRequired(Component, {
    OnRedirecting: () => <div>Redirecting to the login page...</div>,
    signinRedirectArgs: {
      redirect_uri: window.location.href,
    },
  });
};
