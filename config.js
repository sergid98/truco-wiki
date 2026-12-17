// Configuración compartida por las dos páginas.
// "canal" es secreto: cualquiera que lo conozca podría enviar palabras.
window.TRUCO = {
  broker: new URLSearchParams(location.search).get("broker") || "wss://broker.hivemq.com:8884/mqtt",
  canal: "mago-4d9b61c94b0115bc",
};
