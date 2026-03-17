
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { AppProvider } from "./context/productcontext";
import { CartProvider } from "./context/cart_context";
import { FilterContextProvider } from "./context/filter_context";
import { Auth0Provider } from "@auth0/auth0-react";


const root = ReactDOM.createRoot(document.getElementById("root"));
const domainName = process.env.REACT_APP_AUTH_DOMAIN; 
const clientId = process.env.REACT_APP_CLIENT_ID;


root.render(
        <Auth0Provider
               domain = {domainName}
               clientId = {clientId}
               authorizationParams={{ redirect_uri: window.location.origin }}
            >
        <AppProvider>
        <CartProvider>
           <FilterContextProvider>
                           <App />
           </FilterContextProvider>
           </CartProvider>
   </AppProvider>
   </Auth0Provider>
   );
    

reportWebVitals();
