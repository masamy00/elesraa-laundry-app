const debug = false;
const DEV_URL = "http://192.168.1.50:8000";
const PROD_URL = "https://elesraalaundry.com:8000";
const config = {
  BACKEND_URL: debug ?  DEV_URL : PROD_URL,
  GOOGLE_MAPS_API_KEY: "AIzaSyCDs0g4SY30HjCEkQski6N2x6toknQ8XDc",
  DEFAULT_GEOLOCATION: {
    lat: 26.8206,
    lng: 30.8025,
  },
  contactPhoneNumber: "+201000701827",
  contactLandline: "0238579410",
  storeLocation: "https://maps.app.goo.gl/epxXGJFKbYu637SM7",
  whatsappLink: "https://wa.me/+201000701827"
};

export default config;
