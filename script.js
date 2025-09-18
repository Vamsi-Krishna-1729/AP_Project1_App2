require([
  "esri/WebMap",
  "esri/views/MapView",
  "esri/layers/CSVLayer",
  "esri/layers/GeoJSONLayer",
  "esri/widgets/Legend",
  "esri/widgets/LayerList"
], function(WebMap, MapView, CSVLayer, GeoJSONLayer, Legend, LayerList) {

  var webmap = new WebMap({
    portalItem: {
      id: "7fc28db977ad4aedb4f4c6b1c43794e1"
    }
  });

  var crimeCSV = new CSVLayer({
    url: "https://raw.githubusercontent.com/orhuna/WebGIS_SLU_M1/main/Module%202/stl_crime_wgs_84.csv",
    latitudeField: "Latitude",
    longitudeField: "Longitude",
    popupTemplate: {
      title: "Crime Incident",
      content: "Date: {date}<br>Type: {type}<br>Description: {description}"
    },
    renderer: {
      type: "simple",
      symbol: {
        type: "simple-marker",
        color: "yellow",
        size: 6,
        outline: {
          color: "darkred",
          width: 1
        }
      }
    }
  });

  // Rodents GeoJSON Layer
  var rodentsGeo = new GeoJSONLayer({
    url: "https://raw.githubusercontent.com/orhuna/WebGIS_SLU_M1/main/Module%201/Assignment%201/data/rodents.geojson",
    popupTemplate: {
      title: "Rodent Sighting",
      content: "Address: {address}<br>Date: {date}"
    },
    renderer: {
      type: "simple",
      symbol: {
        type: "simple-marker",
        color: "green",
        size: 6,
        outline: {
          color: "darkgreen",
          width: 1
        }
      }
    }
  });

  // Chicago Boundary GeoJSON Layer
  var chicagoGeo = new GeoJSONLayer({
    url: "https://raw.githubusercontent.com/orhuna/WebGIS_SLU_M1/main/Module%201/Assignment%201/data/chicago.geojson",
    popupTemplate: {
      title: "Chicago Boundary",
      content: "Name: {name}"
    },
    renderer: {
      type: "simple",
      symbol: {
        type: "simple-fill",
        color: [0, 0, 255, 0.1],
        outline: {
          color: "blue",
          width: 2
        }
      }
    }
  });


  webmap.add(crimeCSV);
  webmap.add(rodentsGeo);
  webmap.add(chicagoGeo);


  var view = new MapView({
    container: "viewDiv",
    map: webmap,
    center: [-73.9808, 40.7648], 
    zoom: 10
  });


  var legend = new Legend({
    view: view
  });
  var layerList = new LayerList({
    view: view
  });

  view.ui.add(legend, "bottom-left");
  view.ui.add(layerList, "top-right");
});
