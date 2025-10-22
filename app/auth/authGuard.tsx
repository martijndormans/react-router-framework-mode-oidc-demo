import { withAuthenticationRequired } from "react-oidc-context";

export const authGuard = (component: React.ComponentType<never>) => {
  return withAuthenticationRequired(component, {
    OnRedirecting: () => <div>Redirecting to the login page...</div>,
    signinRedirectArgs: {
      redirect_uri: window.location.href,
    },
  });
};
