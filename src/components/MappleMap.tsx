import { mappls, mappls_plugin } from "mappls-web-maps";
import { useEffect, useRef, useState } from "react";
import { MAPLE_MAP_KEY } from "../data/consts";

const mapplsClassObject = new mappls();
const mapplsPluginObject = new mappls_plugin();

const MappleMap = () => {

  const mapRef = useRef(null);
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  const loadObject = {
    map: true,
    layer: 'raster',
    version: '3.0',
    libraries: ['polydraw'],
    plugins: ['direction']
  };

  useEffect(() => {
    mapplsClassObject.initialize(MAPLE_MAP_KEY, loadObject, () => {
      const newMap = mapplsClassObject.Map({
        id: "map",
        properties: {
          center: [21.1702, 72.8311],
          zoom: 4,
        },
      });

      newMap.on("load", () => {
        setIsMapLoaded(true);
      });
      mapRef.current = newMap;
    });
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
      }
    };
  }, []);

  return (
    <div
      id="map"
      style={{ width: "100%", height: "99vh", display: "inline-block" }}    >
      {isMapLoaded}
    </div>
  );
};

export default MappleMap;