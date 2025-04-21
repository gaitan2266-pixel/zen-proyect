<template>
  <q-card class="entrar">
    <!-- Boton de salir(X) -->
    <div class="text-right">
      <!-- crear un nuevo boton para cambiar los colores de la vista -->
      <q-btn no-caps dense class="q-pa-xs" color="black" label="X" size="sm" />
    </div>
    <q-select
      class="q-pa-md"
      color="blue-7"
      v-model="modelCiudad"
      :options="ciudadesDisponibles"
      label="Seleccione la ciudad"
      @input="CargarMapaUbicacion"
    >
    </q-select>

    <!-- Mostrar Mapa -->
    <q-card>
      <q-card-section>
        <!-- <GoogleMap
          :api-key="RetornarApi()"
          style="width: 500px; height: 500px"
          map-type-id="terrain"
          :center="center"
          :zoom="15"
        >
          <Marker
            v-model="item"
            v-for="(marcador, index) in markers"
            :key="index"
            :options="{ position: marcador }"
            :position="marcador"
            :clickable="true"
            :draggable="true"
            v-bind="$attrs"
            @dragend="ActualizarCoordenadas($event.latLng)"
            @drag="ActualizarCoordenadas($event.latLng)"
            v-on:dragend="ActualizarCoordenadas($event.latLng)"
          >
          </Marker>
        </GoogleMap> -->

        <GMapMap
          :center="{lat: 51.093048, lng: 6.842120}"
          :zoom="14"
          map-type-id="terrain"
          style="width: 500px; height: 500px"
        >
         <!--  <GMapCluster :zoomOnClick="true">
            <GMapMarker
              v-for="(marcador, index) in markers"
              :key="index"
              :position="marcador"
              :clickable="true"
              :draggable="true"
              @click="center = marcador"
            />
          </GMapCluster> -->
        </GMapMap>
      </q-card-section>

      <q-card-section>
        Latitud Actual {{ latitud }}<br />
        Longitud Actual {{ longitud }}<br />
      </q-card-section>
    </q-card>

    <q-input
      class="q-pa-md justify-center items-center content-center text-center text-white"
      color="black"
      rounded
      outlined
      v-model="nuevaDireccion"
      label="Digite la direccion"
      clearable
      dense
    >
      <template v-slot:append>
        <q-icon class="cursor-pointer" />
      </template>
    </q-input>

    <div class="row"></div>
    <div class="row"></div>
    <div class="column q-pa-md text-center text-black text-h6">
      <q-btn
        dense
        no-caps
        class="text-center q-pa-xs"
        color="info"
        :label="labelDomicilio"
        icon="people_alt"
        @click="AgregarEditarDomicilio()"
      />
    </div>
  </q-card>
</template>

<script lang="ts">
import Position from "src/clases/Position";

import usuarioClase from "src/clases/Usuario";

import { useRoute, useRouter } from "vue-router";

import ubicacionClase from "src/clases/Ubicacion";

import domicilioClase from "src/clases/Domicilio";

import { GoogleMap, Marker } from "vue3-google-map";

import { FirebaseStore } from "src/stores/FirebaseStore";

import {
  defineComponent,
  ref,
  reactive,
  onBeforeUnmount,
  onMounted,
} from "vue";
import { map as mapaUnderscore } from "underscore";

export default defineComponent({
  name: "CrearActualizarDomicilio",
  components: { GoogleMap, Marker },
  created() {},
  props: {
    crear: {
      type: Boolean,
    },
    domicilio: {
      type: domicilioClase,
    },
    usuarioSeleccionado: {
      type: usuarioClase,
    },
  },
  setup(props) {
    onBeforeUnmount(() => {
      labelDomicilio.value = props.crear
        ? "Crear Domicilio"
        : "Actualizar Domicilio";
    });
    onMounted(() => {
      //console.log(mapRef.value.api);
      //console.log(mapRef.value.map);
      let posicion1: Position = new Position();
      posicion1.setLat(parseFloat("2.9348758774625936"));
      posicion1.setLng(parseFloat("-75.27874052139391"));
      center.setLat(parseFloat("2.9348758774625936"));
      center.setLng(parseFloat("-75.27874052139391"));

      let ubicacion = new ubicacionClase();
      ubicacion.setPosition(posicion1);
      ubicacion.setTitle("Florencia");
      markers.push(posicion1);
    });

    //Definicion de variables basicas
    //Numeros
    const latitud = ref(2.9348758774625936);
    const longitud = ref(-75.27874052139391);

    //String
    const labelDomicilio = ref("");
    const modelCiudad = ref("");
    const nuevaCiudad = ref("");
    const nuevaDireccion = ref("");

    //Objetos
    const route = useRoute();
    const router = useRouter();
    const store = FirebaseStore();
    const item = reactive({});
    const mapRef: any = ref(null);

    const center: Position = reactive(new Position());

    //Arreglos
    const markers: Array<Position> = reactive([]);
    const ciudadesDisponibles = reactive([
      "Bogota",
      "Medellin",
      "Cali",
      "Barranquilla",
    ]);

    //Definicion de metodos
    function RetornarApi() {
      return store.apiKeyGoogleMaps2;
    }

    function AgregarEditarDomicilio() {
      if (props.crear) {
        labelDomicilio.value = "Crear Domicilio";
        AgregarDomicilio();
      } else {
        if (props.domicilio !== undefined) {
          labelDomicilio.value = "Actualizar Domicilio";
          ActualizarDomicilio();
        }
      }
    }

    function AgregarDomicilio() {
      //nuevoDomicilio con propiedades
      //idDomicilio, ciudad, direccion, idUsuario, idUbicacion, latitud, longitud
      let usuario: usuarioClase = new usuarioClase();
      if (props.usuarioSeleccionado !== undefined) {
        usuario.idUsuario = props.usuarioSeleccionado.idUsuario;
      }
      let nuevoDomicilio = {
        idDomicilio: 1,
        ciudad: modelCiudad.value,
        direccion: nuevaDireccion.value,
        idUsuario: usuario.idUsuario,
        latitud: latitud.value,
        longitud: longitud.value,
      };
      let url = store.urlBackendElegida + "api/Domicilio/crearDomicilio";
      store.EnviarPeticion(url, "POST", nuevoDomicilio);
      //dialogoDomicilio.value = false;
    }

    async function ActualizarDomicilio() {
      let domicilioNuevo: domicilioClase = new domicilioClase();
      if (props.domicilio !== undefined) {
        domicilioNuevo.idDomicilio = props.domicilio.idDomicilio;
      }

      let usuario: usuarioClase = new usuarioClase();
      if (props.usuarioSeleccionado !== undefined) {
        usuario.idUsuario = props.usuarioSeleccionado.idUsuario;
      }

      let url = store.urlBackendElegida + "api/Domicilio/ObtenerIdUbicacion";
      let idUbicacionn = await store.EnviarPeticionRespuesta(
        url,
        "POST",
        domicilioNuevo.idDomicilio
      ); //this.domiciliosSeleccionados[0].idDomicilio
      let nuevoDomicilio = {
        idDomicilio: domicilioNuevo.idDomicilio,
        ciudad: modelCiudad.value,
        direccion: nuevaDireccion.value,
        idUsuario: usuario.idUsuario,
        idUbicacion: idUbicacionn,
        latitud: latitud.value,
        longitud: longitud.value,
      };
      console.log({ nuevoDomicilio });
      let url2 = store.urlBackendElegida + "api/Domicilio";
      store.EnviarPeticion(url2, "PUT", nuevoDomicilio);
      //dialogoDomicilio.value = false;
    }

    function CargarMapaUbicacion() {
      let ciudad = modelCiudad.value;
      let latitud, longitud;
      switch (ciudad) {
        case "Bogota":
          latitud = 4.665984005374667;
          longitud = -74.11201953238661;
          CargarLatitudLongitud(latitud, longitud, "Bogota");
          break;
        case "Medellin":
          latitud = 6.24381223144814;
          longitud = -75.56822986305791;
          CargarLatitudLongitud(latitud, longitud, "Medellin");
          break;
        case "Cali":
          latitud = 3.404300027947404;
          longitud = -76.52189083073294;
          CargarLatitudLongitud(latitud, longitud, "Cali");
          break;
        case "Barranquilla":
          latitud = 10.97601594837661;
          longitud = -74.80522932533702;
          CargarLatitudLongitud(latitud, longitud, "Barranquilla");
          break;
      }
    }

    function CargarLatitudLongitud(
      latitud: number,
      longitud: number,
      ciudad: string
    ) {
      let posicion1 = new Position();
      posicion1.setLat(latitud);
      posicion1.setLng(longitud);

      let posicion2 = new Position();
      posicion2.setLat(latitud);
      posicion2.setLng(longitud);

      let ubicacion = new ubicacionClase();
      ubicacion.setPosition(posicion2);
      ubicacion.setTitle(ciudad);
      markers.push(posicion2);
      latitud = latitud;
      longitud = longitud;
    }

    function ActualizarCoordenadas(evnt: any) {
      console.log("moviendose");
      latitud.value = evnt.lat();
      longitud.value = evnt.lng();
    }

    return {
      latitud,
      longitud,
      labelDomicilio,
      modelCiudad,
      nuevaCiudad,
      nuevaDireccion,
      item,
      center,
      ciudadesDisponibles,
      markers,

      //Retorno de metodos
      AgregarEditarDomicilio,
      AgregarDomicilio,
      ActualizarDomicilio,
      CargarMapaUbicacion,
      CargarLatitudLongitud,
      ActualizarCoordenadas,
      RetornarApi,
      mapRef,
    };
  },
});
</script>
