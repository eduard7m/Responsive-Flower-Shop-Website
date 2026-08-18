function initMap() {
    var ubicacion = {lat: 20.717182739488045, lng: -103.39414716460408}; // Reemplaza con las coordenadas de tu dirección
    var map = new google.maps.Map(document.getElementById('map'), {zoom: 14, center: ubicacion});
    var marker = new google.maps.Marker({position: ubicacion, map: map});
  }