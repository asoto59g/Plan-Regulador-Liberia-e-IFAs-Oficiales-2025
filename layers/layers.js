var wms_layers = [];


        var lyr_googlesatellitehybrid_0 = new ol.layer.Tile({
            'title': 'google satellite hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1 = new ol.format.GeoJSON();
var features_reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1 = format_reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1.readFeatures(json_reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1.addFeatures(features_reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1);
var lyr_reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1, 
                style: style_reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1,
                popuplayertitle: 'Áreas de administracion especial-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'Áreas de administracion especial-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1_0.png" /> CANAL<br />\
    <img src="styles/legend/reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1_1.png" /> Estuarino<br />\
    <img src="styles/legend/reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1_2.png" /> Lacustre<br />\
    <img src="styles/legend/reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1_3.png" /> Linea Alta Tensión<br />\
    <img src="styles/legend/reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1_4.png" /> Nacientes<br />\
    <img src="styles/legend/reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1_5.png" /> Palustre (Pantano Herbaceo)<br />\
    <img src="styles/legend/reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1_6.png" /> Pozo<br />\
    <img src="styles/legend/reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1_7.png" /> Protección aeroportuaria<br />\
    <img src="styles/legend/reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1_8.png" /> QUEBRADA<br />\
    <img src="styles/legend/reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1_9.png" /> RIO<br />\
    <img src="styles/legend/reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1_10.png" /> Zonas de Valor Arqueológico<br />\
    <img src="styles/legend/reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1_11.png" /> <br />' });
var format_reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2 = new ol.format.GeoJSON();
var features_reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2 = format_reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2.readFeatures(json_reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2.addFeatures(features_reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2);
var lyr_reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2, 
                style: style_reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2,
                popuplayertitle: 'Áreas de desarrollo urbano-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'Áreas de desarrollo urbano-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2_0.png" /> Zonas Comerciales<br />\
    <img src="styles/legend/reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2_1.png" /> Zonas de Humedal<br />\
    <img src="styles/legend/reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2_2.png" /> Zonas de Uso Agrícola y Agroindustrial<br />\
    <img src="styles/legend/reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2_3.png" /> Zonas de Uso Especial<br />\
    <img src="styles/legend/reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2_4.png" /> Zonas de Uso Mixto<br />\
    <img src="styles/legend/reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2_5.png" /> Zonas Forestales<br />\
    <img src="styles/legend/reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2_6.png" /> Zonas Industriales<br />\
    <img src="styles/legend/reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2_7.png" /> Zonas Residenciales<br />\
    <img src="styles/legend/reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2_8.png" /> <br />' });
var format_reasdesarrollodecortoymedianoplazoCapaNoOficialECOPLAN22kv1_3 = new ol.format.GeoJSON();
var features_reasdesarrollodecortoymedianoplazoCapaNoOficialECOPLAN22kv1_3 = format_reasdesarrollodecortoymedianoplazoCapaNoOficialECOPLAN22kv1_3.readFeatures(json_reasdesarrollodecortoymedianoplazoCapaNoOficialECOPLAN22kv1_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_reasdesarrollodecortoymedianoplazoCapaNoOficialECOPLAN22kv1_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_reasdesarrollodecortoymedianoplazoCapaNoOficialECOPLAN22kv1_3.addFeatures(features_reasdesarrollodecortoymedianoplazoCapaNoOficialECOPLAN22kv1_3);
var lyr_reasdesarrollodecortoymedianoplazoCapaNoOficialECOPLAN22kv1_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_reasdesarrollodecortoymedianoplazoCapaNoOficialECOPLAN22kv1_3, 
                style: style_reasdesarrollodecortoymedianoplazoCapaNoOficialECOPLAN22kv1_3,
                popuplayertitle: 'Áreas desarrollo de corto y mediano plazo-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'Áreas desarrollo de corto y mediano plazo-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/reasdesarrollodecortoymedianoplazoCapaNoOficialECOPLAN22kv1_3_0.png" /> Baja<br />\
    <img src="styles/legend/reasdesarrollodecortoymedianoplazoCapaNoOficialECOPLAN22kv1_3_1.png" /> Moderada<br />\
    <img src="styles/legend/reasdesarrollodecortoymedianoplazoCapaNoOficialECOPLAN22kv1_3_2.png" /> <br />' });
var format_CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4 = new ol.format.GeoJSON();
var features_CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4 = format_CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4.readFeatures(json_CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4.addFeatures(features_CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4);
var lyr_CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4, 
                style: style_CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4,
                popuplayertitle: 'Categorias del paisaje-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'Categorias del paisaje-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4_0.png" /> Alta<br />\
    <img src="styles/legend/CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4_1.png" /> Baja<br />\
    <img src="styles/legend/CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4_2.png" /> Moderada<br />\
    <img src="styles/legend/CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4_3.png" /> Muy Alta<br />\
    <img src="styles/legend/CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4_4.png" /> Muy Baja<br />\
    <img src="styles/legend/CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4_5.png" /> <br />' });
var format_IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5 = new ol.format.GeoJSON();
var features_IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5 = format_IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5.readFeatures(json_IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5.addFeatures(features_IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5);
var lyr_IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5, 
                style: style_IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5,
                popuplayertitle: 'IFA Antropoaptitud (aspectos antropicos)-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'IFA Antropoaptitud (aspectos antropicos)-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5_0.png" /> Alta<br />\
    <img src="styles/legend/IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5_1.png" /> Baja<br />\
    <img src="styles/legend/IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5_2.png" /> Moderada<br />\
    <img src="styles/legend/IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5_3.png" /> Muy Alta<br />\
    <img src="styles/legend/IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5_4.png" /> Muy Baja<br />\
    <img src="styles/legend/IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5_5.png" /> <br />' });
var format_InfraestructuravialCapaNoOficialECOPLAN22kv1_6 = new ol.format.GeoJSON();
var features_InfraestructuravialCapaNoOficialECOPLAN22kv1_6 = format_InfraestructuravialCapaNoOficialECOPLAN22kv1_6.readFeatures(json_InfraestructuravialCapaNoOficialECOPLAN22kv1_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InfraestructuravialCapaNoOficialECOPLAN22kv1_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InfraestructuravialCapaNoOficialECOPLAN22kv1_6.addFeatures(features_InfraestructuravialCapaNoOficialECOPLAN22kv1_6);
var lyr_InfraestructuravialCapaNoOficialECOPLAN22kv1_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InfraestructuravialCapaNoOficialECOPLAN22kv1_6, 
                style: style_InfraestructuravialCapaNoOficialECOPLAN22kv1_6,
                popuplayertitle: 'Infraestructura vial-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'Infraestructura vial-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/InfraestructuravialCapaNoOficialECOPLAN22kv1_6_0.png" /> Primaria<br />\
    <img src="styles/legend/InfraestructuravialCapaNoOficialECOPLAN22kv1_6_1.png" /> Secundaria<br />\
    <img src="styles/legend/InfraestructuravialCapaNoOficialECOPLAN22kv1_6_2.png" /> Terciaria<br />\
    <img src="styles/legend/InfraestructuravialCapaNoOficialECOPLAN22kv1_6_3.png" /> <br />' });
var format_PendientesCapaNoOficialECOPLAN22kv1_7 = new ol.format.GeoJSON();
var features_PendientesCapaNoOficialECOPLAN22kv1_7 = format_PendientesCapaNoOficialECOPLAN22kv1_7.readFeatures(json_PendientesCapaNoOficialECOPLAN22kv1_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PendientesCapaNoOficialECOPLAN22kv1_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PendientesCapaNoOficialECOPLAN22kv1_7.addFeatures(features_PendientesCapaNoOficialECOPLAN22kv1_7);
var lyr_PendientesCapaNoOficialECOPLAN22kv1_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PendientesCapaNoOficialECOPLAN22kv1_7, 
                style: style_PendientesCapaNoOficialECOPLAN22kv1_7,
                popuplayertitle: 'Pendientes-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'Pendientes-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/PendientesCapaNoOficialECOPLAN22kv1_7_0.png" /> Alta<br />\
    <img src="styles/legend/PendientesCapaNoOficialECOPLAN22kv1_7_1.png" /> Baja<br />\
    <img src="styles/legend/PendientesCapaNoOficialECOPLAN22kv1_7_2.png" /> Moderada<br />\
    <img src="styles/legend/PendientesCapaNoOficialECOPLAN22kv1_7_3.png" /> Muy Alta<br />\
    <img src="styles/legend/PendientesCapaNoOficialECOPLAN22kv1_7_4.png" /> Muy Baja<br />\
    <img src="styles/legend/PendientesCapaNoOficialECOPLAN22kv1_7_5.png" /> <br />' });
var format_SITIOS1_8 = new ol.format.GeoJSON();
var features_SITIOS1_8 = format_SITIOS1_8.readFeatures(json_SITIOS1_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SITIOS1_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SITIOS1_8.addFeatures(features_SITIOS1_8);
var lyr_SITIOS1_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SITIOS1_8, 
                style: style_SITIOS1_8,
                popuplayertitle: 'SITIOS~1',
                interactive: true,
    title: 'SITIOS~1<br />\
    <img src="styles/legend/SITIOS1_8_0.png" /> (sin nombre(COM-1)<br />\
    <img src="styles/legend/SITIOS1_8_1.png" /> Agua Fría<br />\
    <img src="styles/legend/SITIOS1_8_2.png" /> Ahogados<br />\
    <img src="styles/legend/SITIOS1_8_3.png" /> Ajuate<br />\
    <img src="styles/legend/SITIOS1_8_4.png" /> Antiguo Puente, Guardia<br />\
    <img src="styles/legend/SITIOS1_8_5.png" /> Antiguo TC NS de las Mercedes (Ermita), Guardia<br />\
    <img src="styles/legend/SITIOS1_8_6.png" /> Arena<br />\
    <img src="styles/legend/SITIOS1_8_7.png" /> Bahía S.A.<br />\
    <img src="styles/legend/SITIOS1_8_8.png" /> Balsal<br />\
    <img src="styles/legend/SITIOS1_8_9.png" /> Batalla<br />\
    <img src="styles/legend/SITIOS1_8_10.png" /> Berlín<br />\
    <img src="styles/legend/SITIOS1_8_11.png" /> Bernabé<br />\
    <img src="styles/legend/SITIOS1_8_12.png" /> Blanco<br />\
    <img src="styles/legend/SITIOS1_8_13.png" /> Blanco-2<br />\
    <img src="styles/legend/SITIOS1_8_14.png" /> Boquerones<br />\
    <img src="styles/legend/SITIOS1_8_15.png" /> Borinquen<br />\
    <img src="styles/legend/SITIOS1_8_16.png" /> Búfalos<br />\
    <img src="styles/legend/SITIOS1_8_17.png" /> Cacao<br />\
    <img src="styles/legend/SITIOS1_8_18.png" /> Camacho<br />\
    <img src="styles/legend/SITIOS1_8_19.png" /> Camino Cacao<br />\
    <img src="styles/legend/SITIOS1_8_20.png" /> Carbonal<br />\
    <img src="styles/legend/SITIOS1_8_21.png" /> Casa Baltodano Agüero<br />\
    <img src="styles/legend/SITIOS1_8_22.png" /> Casa Baltodano Briseño<br />\
    <img src="styles/legend/SITIOS1_8_23.png" /> Casa de la Cultura<br />\
    <img src="styles/legend/SITIOS1_8_24.png" /> Casa Francisco Mayorga Rivas<br />\
    <img src="styles/legend/SITIOS1_8_25.png" /> Casa Zúñiga Clachar<br />\
    <img src="styles/legend/SITIOS1_8_26.png" /> Casona Hacienda Santa Rosa<br />\
    <img src="styles/legend/SITIOS1_8_27.png" /> Catarata Victoria<br />\
    <img src="styles/legend/SITIOS1_8_28.png" /> Caucel<br />\
    <img src="styles/legend/SITIOS1_8_29.png" /> Cedral<br />\
    <img src="styles/legend/SITIOS1_8_30.png" /> Cedro<br />\
    <img src="styles/legend/SITIOS1_8_31.png" /> Chorreras<br />\
    <img src="styles/legend/SITIOS1_8_32.png" /> Colorado<br />\
    <img src="styles/legend/SITIOS1_8_33.png" /> Coneja<br />\
    <img src="styles/legend/SITIOS1_8_34.png" /> Coyol<br />\
    <img src="styles/legend/SITIOS1_8_35.png" /> Crespo<br />\
    <img src="styles/legend/SITIOS1_8_36.png" /> Cuartel<br />\
    <img src="styles/legend/SITIOS1_8_37.png" /> Cueva Las Tinajas<br />\
    <img src="styles/legend/SITIOS1_8_38.png" /> Culebra Salinas<br />\
    <img src="styles/legend/SITIOS1_8_39.png" /> Curubanda<br />\
    <img src="styles/legend/SITIOS1_8_40.png" /> Curubande<br />\
    <img src="styles/legend/SITIOS1_8_41.png" /> Curubandé<br />\
    <img src="styles/legend/SITIOS1_8_42.png" /> Dávila<br />\
    <img src="styles/legend/SITIOS1_8_43.png" /> Dos Quebradas<br />\
    <img src="styles/legend/SITIOS1_8_44.png" /> Dos Rocas<br />\
    <img src="styles/legend/SITIOS1_8_45.png" /> El Cabuyal<br />\
    <img src="styles/legend/SITIOS1_8_46.png" /> El Encino<br />\
    <img src="styles/legend/SITIOS1_8_47.png" /> El Escobio<br />\
    <img src="styles/legend/SITIOS1_8_48.png" /> El Jícaro<br />\
    <img src="styles/legend/SITIOS1_8_49.png" /> El Jocote<br />\
    <img src="styles/legend/SITIOS1_8_50.png" /> El Llano<br />\
    <img src="styles/legend/SITIOS1_8_51.png" /> El Maizal<br />\
    <img src="styles/legend/SITIOS1_8_52.png" /> El Mojón<br />\
    <img src="styles/legend/SITIOS1_8_53.png" /> El Pará<br />\
    <img src="styles/legend/SITIOS1_8_54.png" /> El Peñón<br />\
    <img src="styles/legend/SITIOS1_8_55.png" /> El Petro<br />\
    <img src="styles/legend/SITIOS1_8_56.png" /> El Tiestero<br />\
    <img src="styles/legend/SITIOS1_8_57.png" /> El Zopilote<br />\
    <img src="styles/legend/SITIOS1_8_58.png" /> Eras<br />\
    <img src="styles/legend/SITIOS1_8_59.png" /> Escuela Ascención Esquivel Ibarra<br />\
    <img src="styles/legend/SITIOS1_8_60.png" /> Estero Cabuyal<br />\
    <img src="styles/legend/SITIOS1_8_61.png" /> Felipe<br />\
    <img src="styles/legend/SITIOS1_8_62.png" /> Filadelfia-C<br />\
    <img src="styles/legend/SITIOS1_8_63.png" /> Flechas<br />\
    <img src="styles/legend/SITIOS1_8_64.png" /> Fortuna<br />\
    <img src="styles/legend/SITIOS1_8_65.png" /> Gobernación<br />\
    <img src="styles/legend/SITIOS1_8_66.png" /> Goyo Mora<br />\
    <img src="styles/legend/SITIOS1_8_67.png" /> Guácimo<br />\
    <img src="styles/legend/SITIOS1_8_68.png" /> Hacienda Culebra-1<br />\
    <img src="styles/legend/SITIOS1_8_69.png" /> Hacienda El Jobo<br />\
    <img src="styles/legend/SITIOS1_8_70.png" /> Huacas<br />\
    <img src="styles/legend/SITIOS1_8_71.png" /> Iguanita Salinas<br />\
    <img src="styles/legend/SITIOS1_8_72.png" /> Indio Pintado<br />\
    <img src="styles/legend/SITIOS1_8_73.png" /> Invenio<br />\
    <img src="styles/legend/SITIOS1_8_74.png" /> Justino<br />\
    <img src="styles/legend/SITIOS1_8_75.png" /> La Cascada<br />\
    <img src="styles/legend/SITIOS1_8_76.png" /> La Casona<br />\
    <img src="styles/legend/SITIOS1_8_77.png" /> La Cueva<br />\
    <img src="styles/legend/SITIOS1_8_78.png" /> La Española<br />\
    <img src="styles/legend/SITIOS1_8_79.png" /> La Fe<br />\
    <img src="styles/legend/SITIOS1_8_80.png" /> La Frescura<br />\
    <img src="styles/legend/SITIOS1_8_81.png" /> La Perla<br />\
    <img src="styles/legend/SITIOS1_8_82.png" /> La Tranquerita<br />\
    <img src="styles/legend/SITIOS1_8_83.png" /> Las Imágenes<br />\
    <img src="styles/legend/SITIOS1_8_84.png" /> Las Lilas<br />\
    <img src="styles/legend/SITIOS1_8_85.png" /> Las Melinas<br />\
    <img src="styles/legend/SITIOS1_8_86.png" /> Las Ningueras<br />\
    <img src="styles/legend/SITIOS1_8_87.png" /> Las Pailas<br />\
    <img src="styles/legend/SITIOS1_8_88.png" /> Las Serpientes<br />\
    <img src="styles/legend/SITIOS1_8_89.png" /> Las Tecas<br />\
    <img src="styles/legend/SITIOS1_8_90.png" /> Latran<br />\
    <img src="styles/legend/SITIOS1_8_91.png" /> Los Irigaray<br />\
    <img src="styles/legend/SITIOS1_8_92.png" /> Los Nisperos<br />\
    <img src="styles/legend/SITIOS1_8_93.png" /> Los Pinos<br />\
    <img src="styles/legend/SITIOS1_8_94.png" /> Los Planes<br />\
    <img src="styles/legend/SITIOS1_8_95.png" /> Los Venados<br />\
    <img src="styles/legend/SITIOS1_8_96.png" /> Lucas<br />\
    <img src="styles/legend/SITIOS1_8_97.png" /> Manuel<br />\
    <img src="styles/legend/SITIOS1_8_98.png" /> Mesas<br />\
    <img src="styles/legend/SITIOS1_8_99.png" /> Mogotes<br />\
    <img src="styles/legend/SITIOS1_8_100.png" /> Molino Agua<br />\
    <img src="styles/legend/SITIOS1_8_101.png" /> Neju Nansome<br />\
    <img src="styles/legend/SITIOS1_8_102.png" /> Ojo de Agua<br />\
    <img src="styles/legend/SITIOS1_8_103.png" /> Olivares<br />\
    <img src="styles/legend/SITIOS1_8_104.png" /> Ollas<br />\
    <img src="styles/legend/SITIOS1_8_105.png" /> Pacayal<br />\
    <img src="styles/legend/SITIOS1_8_106.png" /> Panales<br />\
    <img src="styles/legend/SITIOS1_8_107.png" /> Pernales<br />\
    <img src="styles/legend/SITIOS1_8_108.png" /> Pileta<br />\
    <img src="styles/legend/SITIOS1_8_109.png" /> Pineda<br />\
    <img src="styles/legend/SITIOS1_8_110.png" /> Playa Blanca<br />\
    <img src="styles/legend/SITIOS1_8_111.png" /> Pochotal<br />\
    <img src="styles/legend/SITIOS1_8_112.png" /> Pochote<br />\
    <img src="styles/legend/SITIOS1_8_113.png" /> Polo<br />\
    <img src="styles/legend/SITIOS1_8_114.png" /> Potrerillos<br />\
    <img src="styles/legend/SITIOS1_8_115.png" /> Pozo Artesiano<br />\
    <img src="styles/legend/SITIOS1_8_116.png" /> Puerto Coyol<br />\
    <img src="styles/legend/SITIOS1_8_117.png" /> Puerto Culebra<br />\
    <img src="styles/legend/SITIOS1_8_118.png" /> Punta Piedra<br />\
    <img src="styles/legend/SITIOS1_8_119.png" /> Punte Real<br />\
    <img src="styles/legend/SITIOS1_8_120.png" /> Quebrada Victoria<br />\
    <img src="styles/legend/SITIOS1_8_121.png" /> Quiosco del Parque Mario Cañas Ruiz<br />\
    <img src="styles/legend/SITIOS1_8_122.png" /> Rincón Brujo<br />\
    <img src="styles/legend/SITIOS1_8_123.png" /> Rincón de la Vieja<br />\
    <img src="styles/legend/SITIOS1_8_124.png" /> Río Liberia<br />\
    <img src="styles/legend/SITIOS1_8_125.png" /> Rivas<br />\
    <img src="styles/legend/SITIOS1_8_126.png" /> San Antonio<br />\
    <img src="styles/legend/SITIOS1_8_127.png" /> San Fe<br />\
    <img src="styles/legend/SITIOS1_8_128.png" /> San Felipe<br />\
    <img src="styles/legend/SITIOS1_8_129.png" /> San Hernan<br />\
    <img src="styles/legend/SITIOS1_8_130.png" /> Santa Anita<br />\
    <img src="styles/legend/SITIOS1_8_131.png" /> Santa Clara<br />\
    <img src="styles/legend/SITIOS1_8_132.png" /> Sendero<br />\
    <img src="styles/legend/SITIOS1_8_133.png" /> Tempisque<br />\
    <img src="styles/legend/SITIOS1_8_134.png" /> Tempisquito<br />\
    <img src="styles/legend/SITIOS1_8_135.png" /> Templo Católico El Señor de La Agonía (Ermita)<br />\
    <img src="styles/legend/SITIOS1_8_136.png" /> Tizate<br />\
    <img src="styles/legend/SITIOS1_8_137.png" /> Tres Cascadas<br />\
    <img src="styles/legend/SITIOS1_8_138.png" /> Vallejos<br />\
    <img src="styles/legend/SITIOS1_8_139.png" /> Veintidós<br />\
    <img src="styles/legend/SITIOS1_8_140.png" /> Viscoyola<br />\
    <img src="styles/legend/SITIOS1_8_141.png" /> Vista del Mar<br />\
    <img src="styles/legend/SITIOS1_8_142.png" /> Vista Mar<br />\
    <img src="styles/legend/SITIOS1_8_143.png" /> Vivienda Esperanza Castrillo Rovira<br />\
    <img src="styles/legend/SITIOS1_8_144.png" /> Zanja Tapada<br />\
    <img src="styles/legend/SITIOS1_8_145.png" /> Zanjilla<br />\
    <img src="styles/legend/SITIOS1_8_146.png" /> Zapote<br />\
    <img src="styles/legend/SITIOS1_8_147.png" /> Zapotillal<br />\
    <img src="styles/legend/SITIOS1_8_148.png" /> <br />' });
var format_TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9 = new ol.format.GeoJSON();
var features_TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9 = format_TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9.readFeatures(json_TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9.addFeatures(features_TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9);
var lyr_TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9, 
                style: style_TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9,
                popuplayertitle: 'Tipo de uso antrópico-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'Tipo de uso antrópico-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9_0.png" /> Alta<br />\
    <img src="styles/legend/TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9_1.png" /> Baja<br />\
    <img src="styles/legend/TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9_2.png" /> Moderada<br />\
    <img src="styles/legend/TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9_3.png" /> Muy Alta<br />\
    <img src="styles/legend/TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9_4.png" /> Muy Baja<br />\
    <img src="styles/legend/TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9_5.png" /> No Aplica. Valoración de Cero<br />\
    <img src="styles/legend/TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9_6.png" /> <br />' });
var format_UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10 = new ol.format.GeoJSON();
var features_UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10 = format_UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10.readFeatures(json_UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10.addFeatures(features_UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10);
var lyr_UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10, 
                style: style_UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10,
                popuplayertitle: 'Uso del suelo antropico-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'Uso del suelo antropico-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10_0.png" /> Zonas Comerciales<br />\
    <img src="styles/legend/UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10_1.png" /> Zonas de Humedal<br />\
    <img src="styles/legend/UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10_2.png" /> Zonas de Uso Agrícola y Agroindustrial<br />\
    <img src="styles/legend/UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10_3.png" /> Zonas de Uso Especial<br />\
    <img src="styles/legend/UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10_4.png" /> Zonas de Uso Mixto<br />\
    <img src="styles/legend/UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10_5.png" /> Zonas Forestales<br />\
    <img src="styles/legend/UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10_6.png" /> Zonas Industriales<br />\
    <img src="styles/legend/UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10_7.png" /> Zonas Residenciales<br />\
    <img src="styles/legend/UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10_8.png" /> <br />' });
var format_CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11 = new ol.format.GeoJSON();
var features_CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11 = format_CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11.readFeatures(json_CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11.addFeatures(features_CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11);
var lyr_CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11, 
                style: style_CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11,
                popuplayertitle: 'Categorías de uso de la tierra-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'Categorías de uso de la tierra-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11_0.png" /> Alta<br />\
    <img src="styles/legend/CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11_1.png" /> Baja<br />\
    <img src="styles/legend/CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11_2.png" /> Moderada<br />\
    <img src="styles/legend/CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11_3.png" /> Muy Alta<br />\
    <img src="styles/legend/CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11_4.png" /> Muy Baja<br />\
    <img src="styles/legend/CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11_5.png" /> <br />' });
var format_IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12 = new ol.format.GeoJSON();
var features_IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12 = format_IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12.readFeatures(json_IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12.addFeatures(features_IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12);
var lyr_IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12, 
                style: style_IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12,
                popuplayertitle: 'IFA - Aspectos edafológicos-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'IFA - Aspectos edafológicos-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12_0.png" /> Alta<br />\
    <img src="styles/legend/IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12_1.png" /> Baja<br />\
    <img src="styles/legend/IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12_2.png" /> Moderada<br />\
    <img src="styles/legend/IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12_3.png" /> <br />' });
var format_PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13 = new ol.format.GeoJSON();
var features_PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13 = format_PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13.readFeatures(json_PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13.addFeatures(features_PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13);
var lyr_PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13, 
                style: style_PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13,
                popuplayertitle: 'Potencial de uso agrícola por fertilidad-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'Potencial de uso agrícola por fertilidad-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13_0.png" /> Alta<br />\
    <img src="styles/legend/PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13_1.png" /> Baja<br />\
    <img src="styles/legend/PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13_2.png" /> Moderada<br />\
    <img src="styles/legend/PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13_3.png" /> <br />' });
var format_ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14 = new ol.format.GeoJSON();
var features_ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14 = format_ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14.readFeatures(json_ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14.addFeatures(features_ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14);
var lyr_ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14, 
                style: style_ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14,
                popuplayertitle: 'Zonificación de tipos de suelo-Capa Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'Zonificación de tipos de suelo-Capa Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_0.png" /> Fluventic Haplustoll<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_1.png" /> L. y T. Ustorthent,<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_2.png" /> T.  Endoaquepts<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_3.png" /> T. y Fl. Dystrustept<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_4.png" /> T. y Fl. Epiaquents<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_5.png" /> T. y Fl. Haplustept,<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_6.png" /> T. y L. Ustorthent,<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_7.png" /> Typic Dystrudept, f.<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_8.png" /> Typic Dystrudept, m.<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_9.png" /> Typic Dystrudept, s.<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_10.png" /> Typic Dystrustept, s<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_11.png" /> Typic Hapludand, e.<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_12.png" /> Typic Hapludand, f.o<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_13.png" /> Typic Hapludand, m.o<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_14.png" /> Typic Hapludand, s.o<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_15.png" /> Typic Haplustalf, es<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_16.png" /> Typic Haplustert, p.<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_17.png" /> Typic Ustorthent, f.<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_18.png" /> Ustorthent/Dystrudep<br />\
    <img src="styles/legend/ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14_19.png" /> <br />' });
var format_APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15 = new ol.format.GeoJSON();
var features_APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15 = format_APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15.readFeatures(json_APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15.addFeatures(features_APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15);
var lyr_APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15, 
                style: style_APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15,
                popuplayertitle: 'AP Cuerpos y cursos de agua-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'AP Cuerpos y cursos de agua-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15_0.png" /> AP - de lagos y embalses - 50 m<br />\
    <img src="styles/legend/APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15_1.png" /> AP de ríos y quebradas pendientes > 50%<br />\
    <img src="styles/legend/APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15_2.png" /> AP de ríos y quebradas rurales<br />\
    <img src="styles/legend/APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15_3.png" /> AP Nacientes<br />\
    <img src="styles/legend/APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15_4.png" /> AP pozos - 30m<br />\
    <img src="styles/legend/APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15_5.png" /> <br />' });
var format_reasprotegidasCapaNoOficialECOPLAN22kv1_16 = new ol.format.GeoJSON();
var features_reasprotegidasCapaNoOficialECOPLAN22kv1_16 = format_reasprotegidasCapaNoOficialECOPLAN22kv1_16.readFeatures(json_reasprotegidasCapaNoOficialECOPLAN22kv1_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_reasprotegidasCapaNoOficialECOPLAN22kv1_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_reasprotegidasCapaNoOficialECOPLAN22kv1_16.addFeatures(features_reasprotegidasCapaNoOficialECOPLAN22kv1_16);
var lyr_reasprotegidasCapaNoOficialECOPLAN22kv1_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_reasprotegidasCapaNoOficialECOPLAN22kv1_16, 
                style: style_reasprotegidasCapaNoOficialECOPLAN22kv1_16,
                popuplayertitle: 'Áreas protegidas-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'Áreas protegidas-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/reasprotegidasCapaNoOficialECOPLAN22kv1_16_0.png" /> Alta<br />\
    <img src="styles/legend/reasprotegidasCapaNoOficialECOPLAN22kv1_16_1.png" /> Baja<br />\
    <img src="styles/legend/reasprotegidasCapaNoOficialECOPLAN22kv1_16_2.png" /> Muy Baja<br />\
    <img src="styles/legend/reasprotegidasCapaNoOficialECOPLAN22kv1_16_3.png" /> <br />' });
var format_reassujetasPSACapaNoOficialECOPLAN22kv1_17 = new ol.format.GeoJSON();
var features_reassujetasPSACapaNoOficialECOPLAN22kv1_17 = format_reassujetasPSACapaNoOficialECOPLAN22kv1_17.readFeatures(json_reassujetasPSACapaNoOficialECOPLAN22kv1_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_reassujetasPSACapaNoOficialECOPLAN22kv1_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_reassujetasPSACapaNoOficialECOPLAN22kv1_17.addFeatures(features_reassujetasPSACapaNoOficialECOPLAN22kv1_17);
var lyr_reassujetasPSACapaNoOficialECOPLAN22kv1_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_reassujetasPSACapaNoOficialECOPLAN22kv1_17, 
                style: style_reassujetasPSACapaNoOficialECOPLAN22kv1_17,
                popuplayertitle: 'Áreas sujetas PSA-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'Áreas sujetas PSA-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/reassujetasPSACapaNoOficialECOPLAN22kv1_17_0.png" /> protecciondebosque<br />\
    <img src="styles/legend/reassujetasPSACapaNoOficialECOPLAN22kv1_17_1.png" /> regeneracionnatural<br />\
    <img src="styles/legend/reassujetasPSACapaNoOficialECOPLAN22kv1_17_2.png" /> <br />' });
var format_BiotopossensiblesCapaNoOficialECOPLAN22kv1_18 = new ol.format.GeoJSON();
var features_BiotopossensiblesCapaNoOficialECOPLAN22kv1_18 = format_BiotopossensiblesCapaNoOficialECOPLAN22kv1_18.readFeatures(json_BiotopossensiblesCapaNoOficialECOPLAN22kv1_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BiotopossensiblesCapaNoOficialECOPLAN22kv1_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BiotopossensiblesCapaNoOficialECOPLAN22kv1_18.addFeatures(features_BiotopossensiblesCapaNoOficialECOPLAN22kv1_18);
var lyr_BiotopossensiblesCapaNoOficialECOPLAN22kv1_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BiotopossensiblesCapaNoOficialECOPLAN22kv1_18, 
                style: style_BiotopossensiblesCapaNoOficialECOPLAN22kv1_18,
                popuplayertitle: 'Biotopos sensibles-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'Biotopos sensibles-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/BiotopossensiblesCapaNoOficialECOPLAN22kv1_18_0.png" /> Área de protección de recursos hídricos<br />\
    <img src="styles/legend/BiotopossensiblesCapaNoOficialECOPLAN22kv1_18_1.png" /> Bosques secundarios<br />\
    <img src="styles/legend/BiotopossensiblesCapaNoOficialECOPLAN22kv1_18_2.png" /> Bosques secundarios en recuperación<br />\
    <img src="styles/legend/BiotopossensiblesCapaNoOficialECOPLAN22kv1_18_3.png" /> Humedales<br />\
    <img src="styles/legend/BiotopossensiblesCapaNoOficialECOPLAN22kv1_18_4.png" /> <br />' });
var format_CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19 = new ol.format.GeoJSON();
var features_CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19 = format_CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19.readFeatures(json_CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19.addFeatures(features_CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19);
var lyr_CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19, 
                style: style_CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19,
                popuplayertitle: 'Corredores Biológicos-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'Corredores Biológicos-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19_0.png" /> Alta<br />\
    <img src="styles/legend/CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19_1.png" /> Baja<br />\
    <img src="styles/legend/CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19_2.png" /> Moderada<br />\
    <img src="styles/legend/CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19_3.png" /> Muy Alta<br />\
    <img src="styles/legend/CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19_4.png" /> Muy Baja<br />\
    <img src="styles/legend/CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19_5.png" /> <br />' });
var format_IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20 = new ol.format.GeoJSON();
var features_IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20 = format_IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20.readFeatures(json_IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20.addFeatures(features_IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20);
var lyr_IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20, 
                style: style_IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20,
                popuplayertitle: 'IFA - Aspectos Biológicos-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'IFA - Aspectos Biológicos-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20_0.png" /> Alta<br />\
    <img src="styles/legend/IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20_1.png" /> Baja<br />\
    <img src="styles/legend/IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20_2.png" /> Moderada<br />\
    <img src="styles/legend/IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20_3.png" /> Muy Alta<br />\
    <img src="styles/legend/IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20_4.png" /> Muy Baja<br />\
    <img src="styles/legend/IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20_5.png" /> <br />' });
var format_TiposdecoberturaCapaNoOficialECOPLAN22kv1_21 = new ol.format.GeoJSON();
var features_TiposdecoberturaCapaNoOficialECOPLAN22kv1_21 = format_TiposdecoberturaCapaNoOficialECOPLAN22kv1_21.readFeatures(json_TiposdecoberturaCapaNoOficialECOPLAN22kv1_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TiposdecoberturaCapaNoOficialECOPLAN22kv1_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TiposdecoberturaCapaNoOficialECOPLAN22kv1_21.addFeatures(features_TiposdecoberturaCapaNoOficialECOPLAN22kv1_21);
var lyr_TiposdecoberturaCapaNoOficialECOPLAN22kv1_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TiposdecoberturaCapaNoOficialECOPLAN22kv1_21, 
                style: style_TiposdecoberturaCapaNoOficialECOPLAN22kv1_21,
                popuplayertitle: 'Tipos de cobertura-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'Tipos de cobertura-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/TiposdecoberturaCapaNoOficialECOPLAN22kv1_21_0.png" /> Alta<br />\
    <img src="styles/legend/TiposdecoberturaCapaNoOficialECOPLAN22kv1_21_1.png" /> Baja<br />\
    <img src="styles/legend/TiposdecoberturaCapaNoOficialECOPLAN22kv1_21_2.png" /> Moderada<br />\
    <img src="styles/legend/TiposdecoberturaCapaNoOficialECOPLAN22kv1_21_3.png" /> Muy Alta<br />\
    <img src="styles/legend/TiposdecoberturaCapaNoOficialECOPLAN22kv1_21_4.png" /> Muy Baja<br />\
    <img src="styles/legend/TiposdecoberturaCapaNoOficialECOPLAN22kv1_21_5.png" /> <br />' });
var format_ZonasdeVidaCapaOficialCCT22kv1_22 = new ol.format.GeoJSON();
var features_ZonasdeVidaCapaOficialCCT22kv1_22 = format_ZonasdeVidaCapaOficialCCT22kv1_22.readFeatures(json_ZonasdeVidaCapaOficialCCT22kv1_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonasdeVidaCapaOficialCCT22kv1_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonasdeVidaCapaOficialCCT22kv1_22.addFeatures(features_ZonasdeVidaCapaOficialCCT22kv1_22);
var lyr_ZonasdeVidaCapaOficialCCT22kv1_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonasdeVidaCapaOficialCCT22kv1_22, 
                style: style_ZonasdeVidaCapaOficialCCT22kv1_22,
                popuplayertitle: 'Zonas de Vida-Capa Oficial-CCT-22k-v.1',
                interactive: true,
    title: 'Zonas de Vida-Capa Oficial-CCT-22k-v.1<br />\
    <img src="styles/legend/ZonasdeVidaCapaOficialCCT22kv1_22_0.png" /> bosque humedo premontano transicion a basal<br />\
    <img src="styles/legend/ZonasdeVidaCapaOficialCCT22kv1_22_1.png" /> bosque humedo tropical<br />\
    <img src="styles/legend/ZonasdeVidaCapaOficialCCT22kv1_22_2.png" /> bosque humedo tropical transicion a premontano<br />\
    <img src="styles/legend/ZonasdeVidaCapaOficialCCT22kv1_22_3.png" /> bosque muy humedo premontano<br />\
    <img src="styles/legend/ZonasdeVidaCapaOficialCCT22kv1_22_4.png" /> bosque muy humedo tropical transicion a premontano<br />\
    <img src="styles/legend/ZonasdeVidaCapaOficialCCT22kv1_22_5.png" /> bosque pluvial premontano<br />\
    <img src="styles/legend/ZonasdeVidaCapaOficialCCT22kv1_22_6.png" /> bosque seco tropical<br />\
    <img src="styles/legend/ZonasdeVidaCapaOficialCCT22kv1_22_7.png" /> <br />' });
var format_IFAGeoaptitudintegradozonificacion_23 = new ol.format.GeoJSON();
var features_IFAGeoaptitudintegradozonificacion_23 = format_IFAGeoaptitudintegradozonificacion_23.readFeatures(json_IFAGeoaptitudintegradozonificacion_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IFAGeoaptitudintegradozonificacion_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IFAGeoaptitudintegradozonificacion_23.addFeatures(features_IFAGeoaptitudintegradozonificacion_23);
var lyr_IFAGeoaptitudintegradozonificacion_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IFAGeoaptitudintegradozonificacion_23, 
                style: style_IFAGeoaptitudintegradozonificacion_23,
                popuplayertitle: 'IFA Geoaptitud integrado zonificacion',
                interactive: true,
    title: 'IFA Geoaptitud integrado zonificacion<br />\
    <img src="styles/legend/IFAGeoaptitudintegradozonificacion_23_0.png" /> Alta<br />\
    <img src="styles/legend/IFAGeoaptitudintegradozonificacion_23_1.png" /> Baja<br />\
    <img src="styles/legend/IFAGeoaptitudintegradozonificacion_23_2.png" /> Moderada<br />\
    <img src="styles/legend/IFAGeoaptitudintegradozonificacion_23_3.png" /> Muy Baja<br />\
    <img src="styles/legend/IFAGeoaptitudintegradozonificacion_23_4.png" /> <br />' });
var format_IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24 = new ol.format.GeoJSON();
var features_IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24 = format_IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24.readFeatures(json_IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24.addFeatures(features_IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24);
var lyr_IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24, 
                style: style_IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24,
                popuplayertitle: 'IFA Geoaptitud integrado-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'IFA Geoaptitud integrado-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24_0.png" /> Alta<br />\
    <img src="styles/legend/IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24_1.png" /> Baja<br />\
    <img src="styles/legend/IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24_2.png" /> Moderada<br />\
    <img src="styles/legend/IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24_3.png" /> Muy Baja<br />\
    <img src="styles/legend/IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24_4.png" /> <br />' });
var format_Amenazaporinundacion_25 = new ol.format.GeoJSON();
var features_Amenazaporinundacion_25 = format_Amenazaporinundacion_25.readFeatures(json_Amenazaporinundacion_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Amenazaporinundacion_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Amenazaporinundacion_25.addFeatures(features_Amenazaporinundacion_25);
var lyr_Amenazaporinundacion_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Amenazaporinundacion_25, 
                style: style_Amenazaporinundacion_25,
                popuplayertitle: 'Amenaza por inundacion',
                interactive: true,
    title: 'Amenaza por inundacion<br />\
    <img src="styles/legend/Amenazaporinundacion_25_0.png" /> Alta<br />\
    <img src="styles/legend/Amenazaporinundacion_25_1.png" /> Baja<br />\
    <img src="styles/legend/Amenazaporinundacion_25_2.png" /> Moderada<br />\
    <img src="styles/legend/Amenazaporinundacion_25_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Amenazaporinundacion_25_4.png" /> <br />' });
var format_IFAAmenzasnaturales_26 = new ol.format.GeoJSON();
var features_IFAAmenzasnaturales_26 = format_IFAAmenzasnaturales_26.readFeatures(json_IFAAmenzasnaturales_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IFAAmenzasnaturales_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IFAAmenzasnaturales_26.addFeatures(features_IFAAmenzasnaturales_26);
var lyr_IFAAmenzasnaturales_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IFAAmenzasnaturales_26, 
                style: style_IFAAmenzasnaturales_26,
                popuplayertitle: 'IFA Amenzas naturales',
                interactive: true,
    title: 'IFA Amenzas naturales<br />\
    <img src="styles/legend/IFAAmenzasnaturales_26_0.png" /> Baja<br />\
    <img src="styles/legend/IFAAmenzasnaturales_26_1.png" /> Moderada<br />\
    <img src="styles/legend/IFAAmenzasnaturales_26_2.png" /> Muy Baja<br />\
    <img src="styles/legend/IFAAmenzasnaturales_26_3.png" /> <br />' });
var format_Amenazavolcanica_27 = new ol.format.GeoJSON();
var features_Amenazavolcanica_27 = format_Amenazavolcanica_27.readFeatures(json_Amenazavolcanica_27, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Amenazavolcanica_27 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Amenazavolcanica_27.addFeatures(features_Amenazavolcanica_27);
var lyr_Amenazavolcanica_27 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Amenazavolcanica_27, 
                style: style_Amenazavolcanica_27,
                popuplayertitle: 'Amenaza volcanica',
                interactive: true,
    title: 'Amenaza volcanica<br />\
    <img src="styles/legend/Amenazavolcanica_27_0.png" /> Baja<br />\
    <img src="styles/legend/Amenazavolcanica_27_1.png" /> Moderada<br />\
    <img src="styles/legend/Amenazavolcanica_27_2.png" /> Muy Baja<br />\
    <img src="styles/legend/Amenazavolcanica_27_3.png" /> <br />' });
var format_PotencialdeafectaciondeTsunamis_28 = new ol.format.GeoJSON();
var features_PotencialdeafectaciondeTsunamis_28 = format_PotencialdeafectaciondeTsunamis_28.readFeatures(json_PotencialdeafectaciondeTsunamis_28, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PotencialdeafectaciondeTsunamis_28 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PotencialdeafectaciondeTsunamis_28.addFeatures(features_PotencialdeafectaciondeTsunamis_28);
var lyr_PotencialdeafectaciondeTsunamis_28 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PotencialdeafectaciondeTsunamis_28, 
                style: style_PotencialdeafectaciondeTsunamis_28,
                popuplayertitle: 'Potencial de afectacion de Tsunamis',
                interactive: true,
    title: 'Potencial de afectacion de Tsunamis<br />\
    <img src="styles/legend/PotencialdeafectaciondeTsunamis_28_0.png" /> Baja<br />\
    <img src="styles/legend/PotencialdeafectaciondeTsunamis_28_1.png" /> Moderada<br />\
    <img src="styles/legend/PotencialdeafectaciondeTsunamis_28_2.png" /> Muy Baja<br />\
    <img src="styles/legend/PotencialdeafectaciondeTsunamis_28_3.png" /> <br />' });
var format_Potencialdefracturadesuperficie_29 = new ol.format.GeoJSON();
var features_Potencialdefracturadesuperficie_29 = format_Potencialdefracturadesuperficie_29.readFeatures(json_Potencialdefracturadesuperficie_29, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Potencialdefracturadesuperficie_29 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Potencialdefracturadesuperficie_29.addFeatures(features_Potencialdefracturadesuperficie_29);
var lyr_Potencialdefracturadesuperficie_29 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Potencialdefracturadesuperficie_29, 
                style: style_Potencialdefracturadesuperficie_29,
                popuplayertitle: 'Potencial de fractura de superficie',
                interactive: true,
    title: 'Potencial de fractura de superficie<br />\
    <img src="styles/legend/Potencialdefracturadesuperficie_29_0.png" /> Alta<br />\
    <img src="styles/legend/Potencialdefracturadesuperficie_29_1.png" /> Baja<br />\
    <img src="styles/legend/Potencialdefracturadesuperficie_29_2.png" /> Moderada<br />\
    <img src="styles/legend/Potencialdefracturadesuperficie_29_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Potencialdefracturadesuperficie_29_4.png" /> Muy Baja<br />\
    <img src="styles/legend/Potencialdefracturadesuperficie_29_5.png" /> <br />' });
var format_Potencialdelicuefacciondelterreno_30 = new ol.format.GeoJSON();
var features_Potencialdelicuefacciondelterreno_30 = format_Potencialdelicuefacciondelterreno_30.readFeatures(json_Potencialdelicuefacciondelterreno_30, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Potencialdelicuefacciondelterreno_30 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Potencialdelicuefacciondelterreno_30.addFeatures(features_Potencialdelicuefacciondelterreno_30);
var lyr_Potencialdelicuefacciondelterreno_30 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Potencialdelicuefacciondelterreno_30, 
                style: style_Potencialdelicuefacciondelterreno_30,
                popuplayertitle: 'Potencial de licuefaccion del terreno',
                interactive: true,
    title: 'Potencial de licuefaccion del terreno<br />\
    <img src="styles/legend/Potencialdelicuefacciondelterreno_30_0.png" /> Alta<br />\
    <img src="styles/legend/Potencialdelicuefacciondelterreno_30_1.png" /> Moderada<br />\
    <img src="styles/legend/Potencialdelicuefacciondelterreno_30_2.png" /> Muy Alta<br />\
    <img src="styles/legend/Potencialdelicuefacciondelterreno_30_3.png" /> Muy Baja<br />\
    <img src="styles/legend/Potencialdelicuefacciondelterreno_30_4.png" /> <br />' });
var format_Potencialdesismicidadlocal_31 = new ol.format.GeoJSON();
var features_Potencialdesismicidadlocal_31 = format_Potencialdesismicidadlocal_31.readFeatures(json_Potencialdesismicidadlocal_31, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Potencialdesismicidadlocal_31 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Potencialdesismicidadlocal_31.addFeatures(features_Potencialdesismicidadlocal_31);
var lyr_Potencialdesismicidadlocal_31 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Potencialdesismicidadlocal_31, 
                style: style_Potencialdesismicidadlocal_31,
                popuplayertitle: 'Potencial de sismicidad local ',
                interactive: true,
    title: 'Potencial de sismicidad local <br />\
    <img src="styles/legend/Potencialdesismicidadlocal_31_0.png" /> Baja<br />\
    <img src="styles/legend/Potencialdesismicidadlocal_31_1.png" /> Muy Baja<br />\
    <img src="styles/legend/Potencialdesismicidadlocal_31_2.png" /> <br />' });
var format_Direcciondetalud_32 = new ol.format.GeoJSON();
var features_Direcciondetalud_32 = format_Direcciondetalud_32.readFeatures(json_Direcciondetalud_32, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Direcciondetalud_32 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Direcciondetalud_32.addFeatures(features_Direcciondetalud_32);
var lyr_Direcciondetalud_32 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Direcciondetalud_32, 
                style: style_Direcciondetalud_32,
                popuplayertitle: 'Direccion de talud',
                interactive: true,
    title: 'Direccion de talud<br />\
    <img src="styles/legend/Direcciondetalud_32_0.png" /> Alta<br />\
    <img src="styles/legend/Direcciondetalud_32_1.png" /> Baja<br />\
    <img src="styles/legend/Direcciondetalud_32_2.png" /> Moderada<br />\
    <img src="styles/legend/Direcciondetalud_32_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Direcciondetalud_32_4.png" /> <br />' });
var format_Espesordecapasdelsuelo_33 = new ol.format.GeoJSON();
var features_Espesordecapasdelsuelo_33 = format_Espesordecapasdelsuelo_33.readFeatures(json_Espesordecapasdelsuelo_33, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Espesordecapasdelsuelo_33 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Espesordecapasdelsuelo_33.addFeatures(features_Espesordecapasdelsuelo_33);
var lyr_Espesordecapasdelsuelo_33 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Espesordecapasdelsuelo_33, 
                style: style_Espesordecapasdelsuelo_33,
                popuplayertitle: 'Espesor de capas del suelo',
                interactive: true,
    title: 'Espesor de capas del suelo<br />\
    <img src="styles/legend/Espesordecapasdelsuelo_33_0.png" /> Alta<br />\
    <img src="styles/legend/Espesordecapasdelsuelo_33_1.png" /> Baja<br />\
    <img src="styles/legend/Espesordecapasdelsuelo_33_2.png" /> Moderada<br />\
    <img src="styles/legend/Espesordecapasdelsuelo_33_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Espesordecapasdelsuelo_33_4.png" /> <br />' });
var format_Factordesismiscidad_34 = new ol.format.GeoJSON();
var features_Factordesismiscidad_34 = format_Factordesismiscidad_34.readFeatures(json_Factordesismiscidad_34, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Factordesismiscidad_34 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Factordesismiscidad_34.addFeatures(features_Factordesismiscidad_34);
var lyr_Factordesismiscidad_34 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Factordesismiscidad_34, 
                style: style_Factordesismiscidad_34,
                popuplayertitle: 'Factor de sismiscidad',
                interactive: true,
    title: 'Factor de sismiscidad<br />\
    <img src="styles/legend/Factordesismiscidad_34_0.png" /> Baja<br />\
    <img src="styles/legend/Factordesismiscidad_34_1.png" /> Muy Baja<br />\
    <img src="styles/legend/Factordesismiscidad_34_2.png" /> <br />' });
var format_Importanciadeprocesosdeerosion_35 = new ol.format.GeoJSON();
var features_Importanciadeprocesosdeerosion_35 = format_Importanciadeprocesosdeerosion_35.readFeatures(json_Importanciadeprocesosdeerosion_35, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Importanciadeprocesosdeerosion_35 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Importanciadeprocesosdeerosion_35.addFeatures(features_Importanciadeprocesosdeerosion_35);
var lyr_Importanciadeprocesosdeerosion_35 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Importanciadeprocesosdeerosion_35, 
                style: style_Importanciadeprocesosdeerosion_35,
                popuplayertitle: 'Importancia de procesos de erosion',
                interactive: true,
    title: 'Importancia de procesos de erosion<br />\
    <img src="styles/legend/Importanciadeprocesosdeerosion_35_0.png" /> Alta<br />\
    <img src="styles/legend/Importanciadeprocesosdeerosion_35_1.png" /> Baja<br />\
    <img src="styles/legend/Importanciadeprocesosdeerosion_35_2.png" /> Moderada<br />\
    <img src="styles/legend/Importanciadeprocesosdeerosion_35_3.png" /> <br />' });
var format_Precipitacionpromediomensual_36 = new ol.format.GeoJSON();
var features_Precipitacionpromediomensual_36 = format_Precipitacionpromediomensual_36.readFeatures(json_Precipitacionpromediomensual_36, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Precipitacionpromediomensual_36 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Precipitacionpromediomensual_36.addFeatures(features_Precipitacionpromediomensual_36);
var lyr_Precipitacionpromediomensual_36 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Precipitacionpromediomensual_36, 
                style: style_Precipitacionpromediomensual_36,
                popuplayertitle: 'Precipitacion promedio mensual',
                interactive: true,
    title: 'Precipitacion promedio mensual<br />\
    <img src="styles/legend/Precipitacionpromediomensual_36_0.png" /> Alta<br />\
    <img src="styles/legend/Precipitacionpromediomensual_36_1.png" /> Baja<br />\
    <img src="styles/legend/Precipitacionpromediomensual_36_2.png" /> Moderada<br />\
    <img src="styles/legend/Precipitacionpromediomensual_36_3.png" /> <br />' });
var format_PresenciadefallasDenyeretal_37 = new ol.format.GeoJSON();
var features_PresenciadefallasDenyeretal_37 = format_PresenciadefallasDenyeretal_37.readFeatures(json_PresenciadefallasDenyeretal_37, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PresenciadefallasDenyeretal_37 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PresenciadefallasDenyeretal_37.addFeatures(features_PresenciadefallasDenyeretal_37);
var lyr_PresenciadefallasDenyeretal_37 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PresenciadefallasDenyeretal_37, 
                style: style_PresenciadefallasDenyeretal_37,
                popuplayertitle: 'Presencia de fallas Denyer et al',
                interactive: true,
    title: 'Presencia de fallas Denyer et al<br />\
    <img src="styles/legend/PresenciadefallasDenyeretal_37_0.png" /> Alta<br />\
    <img src="styles/legend/PresenciadefallasDenyeretal_37_1.png" /> Baja<br />\
    <img src="styles/legend/PresenciadefallasDenyeretal_37_2.png" /> Moderada<br />\
    <img src="styles/legend/PresenciadefallasDenyeretal_37_3.png" /> Muy Alta<br />\
    <img src="styles/legend/PresenciadefallasDenyeretal_37_4.png" /> Muy Baja<br />\
    <img src="styles/legend/PresenciadefallasDenyeretal_37_5.png" /> <br />' });
var format_Presenciadefallasgeologicas_38 = new ol.format.GeoJSON();
var features_Presenciadefallasgeologicas_38 = format_Presenciadefallasgeologicas_38.readFeatures(json_Presenciadefallasgeologicas_38, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Presenciadefallasgeologicas_38 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Presenciadefallasgeologicas_38.addFeatures(features_Presenciadefallasgeologicas_38);
var lyr_Presenciadefallasgeologicas_38 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Presenciadefallasgeologicas_38, 
                style: style_Presenciadefallasgeologicas_38,
                popuplayertitle: 'Presencia de fallas geologicas',
                interactive: true,
    title: 'Presencia de fallas geologicas<br />\
    <img src="styles/legend/Presenciadefallasgeologicas_38_0.png" /> Alta<br />\
    <img src="styles/legend/Presenciadefallasgeologicas_38_1.png" /> Baja<br />\
    <img src="styles/legend/Presenciadefallasgeologicas_38_2.png" /> Moderada<br />\
    <img src="styles/legend/Presenciadefallasgeologicas_38_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Presenciadefallasgeologicas_38_4.png" /> Muy Baja<br />\
    <img src="styles/legend/Presenciadefallasgeologicas_38_5.png" /> <br />' });
var format_Tipodecoberturavegetal_39 = new ol.format.GeoJSON();
var features_Tipodecoberturavegetal_39 = format_Tipodecoberturavegetal_39.readFeatures(json_Tipodecoberturavegetal_39, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tipodecoberturavegetal_39 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tipodecoberturavegetal_39.addFeatures(features_Tipodecoberturavegetal_39);
var lyr_Tipodecoberturavegetal_39 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tipodecoberturavegetal_39, 
                style: style_Tipodecoberturavegetal_39,
                popuplayertitle: 'Tipo de cobertura vegetal',
                interactive: true,
    title: 'Tipo de cobertura vegetal<br />\
    <img src="styles/legend/Tipodecoberturavegetal_39_0.png" /> Alta<br />\
    <img src="styles/legend/Tipodecoberturavegetal_39_1.png" /> Baja<br />\
    <img src="styles/legend/Tipodecoberturavegetal_39_2.png" /> Moderada<br />\
    <img src="styles/legend/Tipodecoberturavegetal_39_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Tipodecoberturavegetal_39_4.png" /> Muy Baja<br />\
    <img src="styles/legend/Tipodecoberturavegetal_39_5.png" /> <br />' });
var format_Zonasdegeoaptitudhidrogeologica_40 = new ol.format.GeoJSON();
var features_Zonasdegeoaptitudhidrogeologica_40 = format_Zonasdegeoaptitudhidrogeologica_40.readFeatures(json_Zonasdegeoaptitudhidrogeologica_40, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zonasdegeoaptitudhidrogeologica_40 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zonasdegeoaptitudhidrogeologica_40.addFeatures(features_Zonasdegeoaptitudhidrogeologica_40);
var lyr_Zonasdegeoaptitudhidrogeologica_40 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zonasdegeoaptitudhidrogeologica_40, 
                style: style_Zonasdegeoaptitudhidrogeologica_40,
                popuplayertitle: 'Zonas de geoaptitud hidrogeologica',
                interactive: true,
    title: 'Zonas de geoaptitud hidrogeologica<br />\
    <img src="styles/legend/Zonasdegeoaptitudhidrogeologica_40_0.png" /> Alta<br />\
    <img src="styles/legend/Zonasdegeoaptitudhidrogeologica_40_1.png" /> Baja<br />\
    <img src="styles/legend/Zonasdegeoaptitudhidrogeologica_40_2.png" /> Moderada<br />\
    <img src="styles/legend/Zonasdegeoaptitudhidrogeologica_40_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Zonasdegeoaptitudhidrogeologica_40_4.png" /> <br />' });
var format_Densidaddedrenaje_41 = new ol.format.GeoJSON();
var features_Densidaddedrenaje_41 = format_Densidaddedrenaje_41.readFeatures(json_Densidaddedrenaje_41, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Densidaddedrenaje_41 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Densidaddedrenaje_41.addFeatures(features_Densidaddedrenaje_41);
var lyr_Densidaddedrenaje_41 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Densidaddedrenaje_41, 
                style: style_Densidaddedrenaje_41,
                popuplayertitle: 'Densidad de drenaje',
                interactive: true,
    title: 'Densidad de drenaje<br />\
    <img src="styles/legend/Densidaddedrenaje_41_0.png" /> Alta<br />\
    <img src="styles/legend/Densidaddedrenaje_41_1.png" /> Baja<br />\
    <img src="styles/legend/Densidaddedrenaje_41_2.png" /> Moderada<br />\
    <img src="styles/legend/Densidaddedrenaje_41_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Densidaddedrenaje_41_4.png" /> Muy Baja<br />\
    <img src="styles/legend/Densidaddedrenaje_41_5.png" /> <br />' });
var format_Factordelineacion_42 = new ol.format.GeoJSON();
var features_Factordelineacion_42 = format_Factordelineacion_42.readFeatures(json_Factordelineacion_42, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Factordelineacion_42 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Factordelineacion_42.addFeatures(features_Factordelineacion_42);
var lyr_Factordelineacion_42 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Factordelineacion_42, 
                style: style_Factordelineacion_42,
                popuplayertitle: 'Factor de lineacion',
                interactive: true,
    title: 'Factor de lineacion<br />\
    <img src="styles/legend/Factordelineacion_42_0.png" /> Alta<br />\
    <img src="styles/legend/Factordelineacion_42_1.png" /> Baja<br />\
    <img src="styles/legend/Factordelineacion_42_2.png" /> Moderada<br />\
    <img src="styles/legend/Factordelineacion_42_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Factordelineacion_42_4.png" /> <br />' });
var format_Factormodelohidrogeologico_43 = new ol.format.GeoJSON();
var features_Factormodelohidrogeologico_43 = format_Factormodelohidrogeologico_43.readFeatures(json_Factormodelohidrogeologico_43, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Factormodelohidrogeologico_43 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Factormodelohidrogeologico_43.addFeatures(features_Factormodelohidrogeologico_43);
var lyr_Factormodelohidrogeologico_43 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Factormodelohidrogeologico_43, 
                style: style_Factormodelohidrogeologico_43,
                popuplayertitle: 'Factor modelo hidrogeologico',
                interactive: true,
    title: 'Factor modelo hidrogeologico<br />\
    <img src="styles/legend/Factormodelohidrogeologico_43_0.png" /> Alta<br />\
    <img src="styles/legend/Factormodelohidrogeologico_43_1.png" /> Baja<br />\
    <img src="styles/legend/Factormodelohidrogeologico_43_2.png" /> Moderada<br />\
    <img src="styles/legend/Factormodelohidrogeologico_43_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Factormodelohidrogeologico_43_4.png" /> <br />' });
var format_IFAGeoaptitudporfactorlhidrogeologico_44 = new ol.format.GeoJSON();
var features_IFAGeoaptitudporfactorlhidrogeologico_44 = format_IFAGeoaptitudporfactorlhidrogeologico_44.readFeatures(json_IFAGeoaptitudporfactorlhidrogeologico_44, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IFAGeoaptitudporfactorlhidrogeologico_44 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IFAGeoaptitudporfactorlhidrogeologico_44.addFeatures(features_IFAGeoaptitudporfactorlhidrogeologico_44);
var lyr_IFAGeoaptitudporfactorlhidrogeologico_44 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IFAGeoaptitudporfactorlhidrogeologico_44, 
                style: style_IFAGeoaptitudporfactorlhidrogeologico_44,
                popuplayertitle: 'IFA Geoaptitud por factorl hidrogeologico',
                interactive: true,
    title: 'IFA Geoaptitud por factorl hidrogeologico<br />\
    <img src="styles/legend/IFAGeoaptitudporfactorlhidrogeologico_44_0.png" /> Alta<br />\
    <img src="styles/legend/IFAGeoaptitudporfactorlhidrogeologico_44_1.png" /> Baja<br />\
    <img src="styles/legend/IFAGeoaptitudporfactorlhidrogeologico_44_2.png" /> Moderada<br />\
    <img src="styles/legend/IFAGeoaptitudporfactorlhidrogeologico_44_3.png" /> Muy Alta<br />\
    <img src="styles/legend/IFAGeoaptitudporfactorlhidrogeologico_44_4.png" /> <br />' });
var format_Indicedelperfilhidrogeologico_45 = new ol.format.GeoJSON();
var features_Indicedelperfilhidrogeologico_45 = format_Indicedelperfilhidrogeologico_45.readFeatures(json_Indicedelperfilhidrogeologico_45, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Indicedelperfilhidrogeologico_45 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Indicedelperfilhidrogeologico_45.addFeatures(features_Indicedelperfilhidrogeologico_45);
var lyr_Indicedelperfilhidrogeologico_45 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Indicedelperfilhidrogeologico_45, 
                style: style_Indicedelperfilhidrogeologico_45,
                popuplayertitle: 'Indice del perfil hidrogeologico',
                interactive: true,
    title: 'Indice del perfil hidrogeologico<br />\
    <img src="styles/legend/Indicedelperfilhidrogeologico_45_0.png" /> Alta<br />\
    <img src="styles/legend/Indicedelperfilhidrogeologico_45_1.png" /> Baja<br />\
    <img src="styles/legend/Indicedelperfilhidrogeologico_45_2.png" /> Moderada<br />\
    <img src="styles/legend/Indicedelperfilhidrogeologico_45_3.png" /> <br />' });
var format_Localizaciondemanantialesypozos_46 = new ol.format.GeoJSON();
var features_Localizaciondemanantialesypozos_46 = format_Localizaciondemanantialesypozos_46.readFeatures(json_Localizaciondemanantialesypozos_46, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Localizaciondemanantialesypozos_46 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Localizaciondemanantialesypozos_46.addFeatures(features_Localizaciondemanantialesypozos_46);
var lyr_Localizaciondemanantialesypozos_46 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Localizaciondemanantialesypozos_46, 
                style: style_Localizaciondemanantialesypozos_46,
                popuplayertitle: 'Localizacion de manantiales y pozos',
                interactive: true,
    title: 'Localizacion de manantiales y pozos<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_0.png" /> ALBERGUE<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_1.png" /> ASADA<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_2.png" /> BUENA VISTA<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_3.png" /> CANAL HOTEL<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_4.png" /> CASCADA<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_5.png" /> CHILAMATE DOS<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_6.png" /> EL NISPERO<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_7.png" /> EL YUGO<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_8.png" /> F2<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_9.png" /> HOTEL<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_10.png" /> IZQUIERDA<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_11.png" /> LA PAILA<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_12.png" /> LA PELA<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_13.png" /> LA PRESA<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_14.png" /> LA VICTORIA<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_15.png" /> LAS LILAS<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_16.png" /> LILAS<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_17.png" /> NACIENTE LA VICTORIA<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_18.png" /> NACIMIENTO 1<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_19.png" /> NACIMIENTO 2<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_20.png" /> NI<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_21.png" /> PILETA 5<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_22.png" /> PILETA 9<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_23.png" /> PORTON<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_24.png" /> POZO 1 LAS ZANJITAS<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_25.png" /> POZO 2 LOS LAGOS<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_26.png" /> POZO N? 1<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_27.png" /> POZO N?1<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_28.png" /> RIO SALITRAL<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_29.png" /> SALA DE MASAJE<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_30.png" /> SIN  NOMBRE<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_31.png" /> SIN N0MBRE<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_32.png" /> SIN N0MBRE 3<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_33.png" /> SIN NOMBRE<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_34.png" /> SIN NOMBRE 0<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_35.png" /> SIN NOMBRE 1<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_36.png" /> SIN NOMBRE 2<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_37.png" /> SIN NOMBRE 3<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_38.png" /> SIN NOMBRE 4<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_39.png" /> SIN NOMBRE 5<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_40.png" /> TERCIOPELO<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_41.png" /> TERMAL<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_42.png" /> TOMA DE AGUA Q.LA VICTORIA<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_43.png" /> TOMA GANADO<br />\
    <img src="styles/legend/Localizaciondemanantialesypozos_46_44.png" /> <br />' });
var format_Potencialdeinfiltracionenelterreno_47 = new ol.format.GeoJSON();
var features_Potencialdeinfiltracionenelterreno_47 = format_Potencialdeinfiltracionenelterreno_47.readFeatures(json_Potencialdeinfiltracionenelterreno_47, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Potencialdeinfiltracionenelterreno_47 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Potencialdeinfiltracionenelterreno_47.addFeatures(features_Potencialdeinfiltracionenelterreno_47);
var lyr_Potencialdeinfiltracionenelterreno_47 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Potencialdeinfiltracionenelterreno_47, 
                style: style_Potencialdeinfiltracionenelterreno_47,
                popuplayertitle: 'Potencial de infiltracion en el terreno',
                interactive: true,
    title: 'Potencial de infiltracion en el terreno<br />\
    <img src="styles/legend/Potencialdeinfiltracionenelterreno_47_0.png" /> Alta<br />\
    <img src="styles/legend/Potencialdeinfiltracionenelterreno_47_1.png" /> Baja<br />\
    <img src="styles/legend/Potencialdeinfiltracionenelterreno_47_2.png" /> Moderada<br />\
    <img src="styles/legend/Potencialdeinfiltracionenelterreno_47_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Potencialdeinfiltracionenelterreno_47_4.png" /> Muy Baja<br />\
    <img src="styles/legend/Potencialdeinfiltracionenelterreno_47_5.png" /> <br />' });
var format_Precipitacionpromedioanual_48 = new ol.format.GeoJSON();
var features_Precipitacionpromedioanual_48 = format_Precipitacionpromedioanual_48.readFeatures(json_Precipitacionpromedioanual_48, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Precipitacionpromedioanual_48 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Precipitacionpromedioanual_48.addFeatures(features_Precipitacionpromedioanual_48);
var lyr_Precipitacionpromedioanual_48 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Precipitacionpromedioanual_48, 
                style: style_Precipitacionpromedioanual_48,
                popuplayertitle: 'Precipitacion promedio anual',
                interactive: true,
    title: 'Precipitacion promedio anual<br />\
    <img src="styles/legend/Precipitacionpromedioanual_48_0.png" /> Alta<br />\
    <img src="styles/legend/Precipitacionpromedioanual_48_1.png" /> Moderada<br />\
    <img src="styles/legend/Precipitacionpromedioanual_48_2.png" /> Muy Alta<br />\
    <img src="styles/legend/Precipitacionpromedioanual_48_3.png" /> <br />' });
var format_Vulnerabilidadacuiferaacontaminacion_49 = new ol.format.GeoJSON();
var features_Vulnerabilidadacuiferaacontaminacion_49 = format_Vulnerabilidadacuiferaacontaminacion_49.readFeatures(json_Vulnerabilidadacuiferaacontaminacion_49, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Vulnerabilidadacuiferaacontaminacion_49 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Vulnerabilidadacuiferaacontaminacion_49.addFeatures(features_Vulnerabilidadacuiferaacontaminacion_49);
var lyr_Vulnerabilidadacuiferaacontaminacion_49 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Vulnerabilidadacuiferaacontaminacion_49, 
                style: style_Vulnerabilidadacuiferaacontaminacion_49,
                popuplayertitle: 'Vulnerabilidad acuifera a contaminacion',
                interactive: true,
    title: 'Vulnerabilidad acuifera a contaminacion<br />\
    <img src="styles/legend/Vulnerabilidadacuiferaacontaminacion_49_0.png" /> Baja<br />\
    <img src="styles/legend/Vulnerabilidadacuiferaacontaminacion_49_1.png" /> Media<br />\
    <img src="styles/legend/Vulnerabilidadacuiferaacontaminacion_49_2.png" /> <br />' });
var format_Categoriasdependientes_50 = new ol.format.GeoJSON();
var features_Categoriasdependientes_50 = format_Categoriasdependientes_50.readFeatures(json_Categoriasdependientes_50, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Categoriasdependientes_50 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Categoriasdependientes_50.addFeatures(features_Categoriasdependientes_50);
var lyr_Categoriasdependientes_50 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Categoriasdependientes_50, 
                style: style_Categoriasdependientes_50,
                popuplayertitle: 'Categorias de pendientes',
                interactive: true,
    title: 'Categorias de pendientes<br />\
    <img src="styles/legend/Categoriasdependientes_50_0.png" /> Alta<br />\
    <img src="styles/legend/Categoriasdependientes_50_1.png" /> Baja<br />\
    <img src="styles/legend/Categoriasdependientes_50_2.png" /> Moderada<br />\
    <img src="styles/legend/Categoriasdependientes_50_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Categoriasdependientes_50_4.png" /> Muy Baja<br />\
    <img src="styles/legend/Categoriasdependientes_50_5.png" /> <br />' });
var format_Densidaddedrenaje_51 = new ol.format.GeoJSON();
var features_Densidaddedrenaje_51 = format_Densidaddedrenaje_51.readFeatures(json_Densidaddedrenaje_51, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Densidaddedrenaje_51 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Densidaddedrenaje_51.addFeatures(features_Densidaddedrenaje_51);
var lyr_Densidaddedrenaje_51 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Densidaddedrenaje_51, 
                style: style_Densidaddedrenaje_51,
                popuplayertitle: 'Densidad de drenaje',
                interactive: true,
    title: 'Densidad de drenaje<br />\
    <img src="styles/legend/Densidaddedrenaje_51_0.png" /> Alta<br />\
    <img src="styles/legend/Densidaddedrenaje_51_1.png" /> Baja<br />\
    <img src="styles/legend/Densidaddedrenaje_51_2.png" /> Moderada<br />\
    <img src="styles/legend/Densidaddedrenaje_51_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Densidaddedrenaje_51_4.png" /> Muy Baja<br />\
    <img src="styles/legend/Densidaddedrenaje_51_5.png" /> <br />' });
var format_Geomorfologia_52 = new ol.format.GeoJSON();
var features_Geomorfologia_52 = format_Geomorfologia_52.readFeatures(json_Geomorfologia_52, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Geomorfologia_52 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Geomorfologia_52.addFeatures(features_Geomorfologia_52);
var lyr_Geomorfologia_52 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Geomorfologia_52, 
                style: style_Geomorfologia_52,
                popuplayertitle: 'Geomorfologia',
                interactive: true,
    title: 'Geomorfologia<br />\
    <img src="styles/legend/Geomorfologia_52_0.png" /> 0-3<br />\
    <img src="styles/legend/Geomorfologia_52_1.png" /> 15-30<br />\
    <img src="styles/legend/Geomorfologia_52_2.png" /> 3-8<br />\
    <img src="styles/legend/Geomorfologia_52_3.png" /> 30-60<br />\
    <img src="styles/legend/Geomorfologia_52_4.png" /> 60-75<br />\
    <img src="styles/legend/Geomorfologia_52_5.png" /> 8-15<br />\
    <img src="styles/legend/Geomorfologia_52_6.png" /> mas de 75<br />\
    <img src="styles/legend/Geomorfologia_52_7.png" /> <br />' });
var format_IFAgeoaptitudporgeodinamicaexterna_53 = new ol.format.GeoJSON();
var features_IFAgeoaptitudporgeodinamicaexterna_53 = format_IFAgeoaptitudporgeodinamicaexterna_53.readFeatures(json_IFAgeoaptitudporgeodinamicaexterna_53, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IFAgeoaptitudporgeodinamicaexterna_53 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IFAgeoaptitudporgeodinamicaexterna_53.addFeatures(features_IFAgeoaptitudporgeodinamicaexterna_53);
var lyr_IFAgeoaptitudporgeodinamicaexterna_53 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IFAgeoaptitudporgeodinamicaexterna_53, 
                style: style_IFAgeoaptitudporgeodinamicaexterna_53,
                popuplayertitle: 'IFA geoaptitud por geodinamica externa',
                interactive: true,
    title: 'IFA geoaptitud por geodinamica externa<br />\
    <img src="styles/legend/IFAgeoaptitudporgeodinamicaexterna_53_0.png" /> Alta<br />\
    <img src="styles/legend/IFAgeoaptitudporgeodinamicaexterna_53_1.png" /> Baja<br />\
    <img src="styles/legend/IFAgeoaptitudporgeodinamicaexterna_53_2.png" /> Moderada<br />\
    <img src="styles/legend/IFAgeoaptitudporgeodinamicaexterna_53_3.png" /> Muy Baja<br />\
    <img src="styles/legend/IFAgeoaptitudporgeodinamicaexterna_53_4.png" /> <br />' });
var format_Importanciaareasdesedimentcion_54 = new ol.format.GeoJSON();
var features_Importanciaareasdesedimentcion_54 = format_Importanciaareasdesedimentcion_54.readFeatures(json_Importanciaareasdesedimentcion_54, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Importanciaareasdesedimentcion_54 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Importanciaareasdesedimentcion_54.addFeatures(features_Importanciaareasdesedimentcion_54);
var lyr_Importanciaareasdesedimentcion_54 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Importanciaareasdesedimentcion_54, 
                style: style_Importanciaareasdesedimentcion_54,
                popuplayertitle: 'Importancia areas de sedimentcion',
                interactive: true,
    title: 'Importancia areas de sedimentcion<br />\
    <img src="styles/legend/Importanciaareasdesedimentcion_54_0.png" /> Alta<br />\
    <img src="styles/legend/Importanciaareasdesedimentcion_54_1.png" /> Moderada<br />\
    <img src="styles/legend/Importanciaareasdesedimentcion_54_2.png" /> Muy Baja<br />\
    <img src="styles/legend/Importanciaareasdesedimentcion_54_3.png" /> <br />' });
var format_Importanciaerosionactiva_55 = new ol.format.GeoJSON();
var features_Importanciaerosionactiva_55 = format_Importanciaerosionactiva_55.readFeatures(json_Importanciaerosionactiva_55, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Importanciaerosionactiva_55 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Importanciaerosionactiva_55.addFeatures(features_Importanciaerosionactiva_55);
var lyr_Importanciaerosionactiva_55 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Importanciaerosionactiva_55, 
                style: style_Importanciaerosionactiva_55,
                popuplayertitle: 'Importancia erosion activa',
                interactive: true,
    title: 'Importancia erosion activa<br />\
    <img src="styles/legend/Importanciaerosionactiva_55_0.png" /> Alta<br />\
    <img src="styles/legend/Importanciaerosionactiva_55_1.png" /> Baja<br />\
    <img src="styles/legend/Importanciaerosionactiva_55_2.png" /> Moderada<br />\
    <img src="styles/legend/Importanciaerosionactiva_55_3.png" /> <br />' });
var format_Porosidadypemeabilidadaparente_56 = new ol.format.GeoJSON();
var features_Porosidadypemeabilidadaparente_56 = format_Porosidadypemeabilidadaparente_56.readFeatures(json_Porosidadypemeabilidadaparente_56, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Porosidadypemeabilidadaparente_56 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Porosidadypemeabilidadaparente_56.addFeatures(features_Porosidadypemeabilidadaparente_56);
var lyr_Porosidadypemeabilidadaparente_56 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Porosidadypemeabilidadaparente_56, 
                style: style_Porosidadypemeabilidadaparente_56,
                popuplayertitle: 'Porosidad y pemeabilidad aparente',
                interactive: true,
    title: 'Porosidad y pemeabilidad aparente<br />\
    <img src="styles/legend/Porosidadypemeabilidadaparente_56_0.png" /> Alta<br />\
    <img src="styles/legend/Porosidadypemeabilidadaparente_56_1.png" /> Baja<br />\
    <img src="styles/legend/Porosidadypemeabilidadaparente_56_2.png" /> Moderada<br />\
    <img src="styles/legend/Porosidadypemeabilidadaparente_56_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Porosidadypemeabilidadaparente_56_4.png" /> <br />' });
var format_Perfilesgeologicos_57 = new ol.format.GeoJSON();
var features_Perfilesgeologicos_57 = format_Perfilesgeologicos_57.readFeatures(json_Perfilesgeologicos_57, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Perfilesgeologicos_57 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Perfilesgeologicos_57.addFeatures(features_Perfilesgeologicos_57);
var lyr_Perfilesgeologicos_57 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Perfilesgeologicos_57, 
                style: style_Perfilesgeologicos_57,
                popuplayertitle: 'Perfiles geologicos',
                interactive: true,
    title: 'Perfiles geologicos<br />\
    <img src="styles/legend/Perfilesgeologicos_57_0.png" /> A-B<br />\
    <img src="styles/legend/Perfilesgeologicos_57_1.png" /> C-D<br />\
    <img src="styles/legend/Perfilesgeologicos_57_2.png" /> <br />' });
var format_Meteorizaciondematerialgeologico_58 = new ol.format.GeoJSON();
var features_Meteorizaciondematerialgeologico_58 = format_Meteorizaciondematerialgeologico_58.readFeatures(json_Meteorizaciondematerialgeologico_58, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Meteorizaciondematerialgeologico_58 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Meteorizaciondematerialgeologico_58.addFeatures(features_Meteorizaciondematerialgeologico_58);
var lyr_Meteorizaciondematerialgeologico_58 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Meteorizaciondematerialgeologico_58, 
                style: style_Meteorizaciondematerialgeologico_58,
                popuplayertitle: 'Meteorizacion de material geologico',
                interactive: true,
    title: 'Meteorizacion de material geologico<br />\
    <img src="styles/legend/Meteorizaciondematerialgeologico_58_0.png" /> Alta<br />\
    <img src="styles/legend/Meteorizaciondematerialgeologico_58_1.png" /> Baja<br />\
    <img src="styles/legend/Meteorizaciondematerialgeologico_58_2.png" /> Moderada<br />\
    <img src="styles/legend/Meteorizaciondematerialgeologico_58_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Meteorizaciondematerialgeologico_58_4.png" /> <br />' });
var format_LitologaCapaNoOficialECOPLAN22kv1_59 = new ol.format.GeoJSON();
var features_LitologaCapaNoOficialECOPLAN22kv1_59 = format_LitologaCapaNoOficialECOPLAN22kv1_59.readFeatures(json_LitologaCapaNoOficialECOPLAN22kv1_59, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LitologaCapaNoOficialECOPLAN22kv1_59 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LitologaCapaNoOficialECOPLAN22kv1_59.addFeatures(features_LitologaCapaNoOficialECOPLAN22kv1_59);
var lyr_LitologaCapaNoOficialECOPLAN22kv1_59 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LitologaCapaNoOficialECOPLAN22kv1_59, 
                style: style_LitologaCapaNoOficialECOPLAN22kv1_59,
                popuplayertitle: 'Litología-Capa No Oficial-ECOPLAN-22k-v.1',
                interactive: true,
    title: 'Litología-Capa No Oficial-ECOPLAN-22k-v.1<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_0.png" /> JK-CN Complejo de Nicoya<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_1.png" /> K-Po Plagiogranito Ocotal<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_2.png" /> Nm-Dc Dacita Carbonal<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_3.png" /> Nm-Gv Góngora Viejo<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_4.png" /> Nmp-Pb Lavas Pelón de la Bajura<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_5.png" /> Np-Bl2 Formación Bagaces, Toba Limbo II<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_6.png" /> Np-Bpa Formación Bagaces, Toba Pan de Azúcar<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_7.png" /> Np-Bps Formación Bagaces, Toba Poza Salada<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_8.png" /> Np-Bsr Formación Bagaces,Toba Santa Rosa<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_9.png" /> NQ-de Depósitos epivolcaniclásticos<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_10.png" /> NQ-Zh Zona hidrotermal<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_11.png" /> Pe-Z Formación Descartes, Miembro Zapotal<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_12.png" /> Peo-J Formación Junquillal<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_13.png" /> Q-A Formación Alcántaro<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_14.png" /> Q-Brc Formación Bagaces, Toba Río Colorado<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_15.png" /> Q-Brv Formación Bagaces, Toba Rodeo Viejo<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_16.png" /> Q-da Neocordillera, Debris avalanche<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_17.png" /> Q-Dcd Dacitas Cañas Dulces<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_18.png" /> Q-Lbv Formación Liberia, Toba Buena Vista<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_19.png" /> Q-Lc Lacustre Loma Camastro<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_20.png" /> Q-lh Neocordillera, lahar<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_21.png" /> Q-Lrl Formación Liberia, Toba Río Liberia<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_22.png" /> Q-Ls Formación Liberia, Toba Salitral<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_23.png" /> Q-Lsf Formación Liberia,Toba Santa Fe<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_24.png" /> Q-M Formación Monteverde<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_25.png" /> Q-Pa Paleocordillera<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_26.png" /> Q-Pr Protocordillera<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_27.png" /> QA Formación Alcántaro<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_28.png" /> Qal Depósito aluvial<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_29.png" /> Qc Depósito coluvial<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_30.png" /> Qd Duna costera inactiva<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_31.png" /> Qh Humedal<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_32.png" /> Ql Neocordillera, lava<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_33.png" /> QN-Blc Formación Bagaces, Toba La Casona<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_34.png" /> Qp Depósito de playa<br />\
    <img src="styles/legend/LitologaCapaNoOficialECOPLAN22kv1_59_35.png" /> <br />' });
var format_IFAGeoaptitudLitopetrofisico_60 = new ol.format.GeoJSON();
var features_IFAGeoaptitudLitopetrofisico_60 = format_IFAGeoaptitudLitopetrofisico_60.readFeatures(json_IFAGeoaptitudLitopetrofisico_60, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IFAGeoaptitudLitopetrofisico_60 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IFAGeoaptitudLitopetrofisico_60.addFeatures(features_IFAGeoaptitudLitopetrofisico_60);
var lyr_IFAGeoaptitudLitopetrofisico_60 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IFAGeoaptitudLitopetrofisico_60, 
                style: style_IFAGeoaptitudLitopetrofisico_60,
                popuplayertitle: 'IFA Geoaptitud Litopetrofisico',
                interactive: true,
    title: 'IFA Geoaptitud Litopetrofisico<br />\
    <img src="styles/legend/IFAGeoaptitudLitopetrofisico_60_0.png" /> Alta<br />\
    <img src="styles/legend/IFAGeoaptitudLitopetrofisico_60_1.png" /> Baja<br />\
    <img src="styles/legend/IFAGeoaptitudLitopetrofisico_60_2.png" /> Moderada<br />\
    <img src="styles/legend/IFAGeoaptitudLitopetrofisico_60_3.png" /> Muy Alta<br />\
    <img src="styles/legend/IFAGeoaptitudLitopetrofisico_60_4.png" /> <br />' });
var format_Factordelineacion_61 = new ol.format.GeoJSON();
var features_Factordelineacion_61 = format_Factordelineacion_61.readFeatures(json_Factordelineacion_61, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Factordelineacion_61 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Factordelineacion_61.addFeatures(features_Factordelineacion_61);
var lyr_Factordelineacion_61 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Factordelineacion_61, 
                style: style_Factordelineacion_61,
                popuplayertitle: 'Factor de lineacion',
                interactive: true,
    title: 'Factor de lineacion<br />\
    <img src="styles/legend/Factordelineacion_61_0.png" /> Alta<br />\
    <img src="styles/legend/Factordelineacion_61_1.png" /> Baja<br />\
    <img src="styles/legend/Factordelineacion_61_2.png" /> Moderada<br />\
    <img src="styles/legend/Factordelineacion_61_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Factordelineacion_61_4.png" /> <br />' });
var format_Durezadelmaterialgeologico_62 = new ol.format.GeoJSON();
var features_Durezadelmaterialgeologico_62 = format_Durezadelmaterialgeologico_62.readFeatures(json_Durezadelmaterialgeologico_62, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Durezadelmaterialgeologico_62 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Durezadelmaterialgeologico_62.addFeatures(features_Durezadelmaterialgeologico_62);
var lyr_Durezadelmaterialgeologico_62 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Durezadelmaterialgeologico_62, 
                style: style_Durezadelmaterialgeologico_62,
                popuplayertitle: 'Dureza del material geologico',
                interactive: true,
    title: 'Dureza del material geologico<br />\
    <img src="styles/legend/Durezadelmaterialgeologico_62_0.png" /> Alta<br />\
    <img src="styles/legend/Durezadelmaterialgeologico_62_1.png" /> Baja<br />\
    <img src="styles/legend/Durezadelmaterialgeologico_62_2.png" /> Moderada<br />\
    <img src="styles/legend/Durezadelmaterialgeologico_62_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Durezadelmaterialgeologico_62_4.png" /> Muy Baja<br />\
    <img src="styles/legend/Durezadelmaterialgeologico_62_5.png" /> <br />' });
var format_Espesordelacapadelsuelo_63 = new ol.format.GeoJSON();
var features_Espesordelacapadelsuelo_63 = format_Espesordelacapadelsuelo_63.readFeatures(json_Espesordelacapadelsuelo_63, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Espesordelacapadelsuelo_63 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Espesordelacapadelsuelo_63.addFeatures(features_Espesordelacapadelsuelo_63);
var lyr_Espesordelacapadelsuelo_63 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Espesordelacapadelsuelo_63, 
                style: style_Espesordelacapadelsuelo_63,
                popuplayertitle: 'Espesor de la capa del suelo',
                interactive: true,
    title: 'Espesor de la capa del suelo<br />\
    <img src="styles/legend/Espesordelacapadelsuelo_63_0.png" /> Alta<br />\
    <img src="styles/legend/Espesordelacapadelsuelo_63_1.png" /> Baja<br />\
    <img src="styles/legend/Espesordelacapadelsuelo_63_2.png" /> Moderada<br />\
    <img src="styles/legend/Espesordelacapadelsuelo_63_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Espesordelacapadelsuelo_63_4.png" /> <br />' });
var format_Contenidoarcilladelsuelo_64 = new ol.format.GeoJSON();
var features_Contenidoarcilladelsuelo_64 = format_Contenidoarcilladelsuelo_64.readFeatures(json_Contenidoarcilladelsuelo_64, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Contenidoarcilladelsuelo_64 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Contenidoarcilladelsuelo_64.addFeatures(features_Contenidoarcilladelsuelo_64);
var lyr_Contenidoarcilladelsuelo_64 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Contenidoarcilladelsuelo_64, 
                style: style_Contenidoarcilladelsuelo_64,
                popuplayertitle: 'Contenido arcilla del suelo',
                interactive: true,
    title: 'Contenido arcilla del suelo<br />\
    <img src="styles/legend/Contenidoarcilladelsuelo_64_0.png" /> Alta<br />\
    <img src="styles/legend/Contenidoarcilladelsuelo_64_1.png" /> Baja<br />\
    <img src="styles/legend/Contenidoarcilladelsuelo_64_2.png" /> Moderada<br />\
    <img src="styles/legend/Contenidoarcilladelsuelo_64_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Contenidoarcilladelsuelo_64_4.png" /> <br />' });
var format_Consistenciadelmaterialgeologico_65 = new ol.format.GeoJSON();
var features_Consistenciadelmaterialgeologico_65 = format_Consistenciadelmaterialgeologico_65.readFeatures(json_Consistenciadelmaterialgeologico_65, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Consistenciadelmaterialgeologico_65 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Consistenciadelmaterialgeologico_65.addFeatures(features_Consistenciadelmaterialgeologico_65);
var lyr_Consistenciadelmaterialgeologico_65 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Consistenciadelmaterialgeologico_65, 
                style: style_Consistenciadelmaterialgeologico_65,
                popuplayertitle: 'Consistencia del material geologico',
                interactive: true,
    title: 'Consistencia del material geologico<br />\
    <img src="styles/legend/Consistenciadelmaterialgeologico_65_0.png" /> Alta<br />\
    <img src="styles/legend/Consistenciadelmaterialgeologico_65_1.png" /> Baja<br />\
    <img src="styles/legend/Consistenciadelmaterialgeologico_65_2.png" /> Moderada<br />\
    <img src="styles/legend/Consistenciadelmaterialgeologico_65_3.png" /> Muy Alta<br />\
    <img src="styles/legend/Consistenciadelmaterialgeologico_65_4.png" /> Muy Baja<br />\
    <img src="styles/legend/Consistenciadelmaterialgeologico_65_5.png" /> <br />' });
var format_Zonificacion2025Oficial_66 = new ol.format.GeoJSON();
var features_Zonificacion2025Oficial_66 = format_Zonificacion2025Oficial_66.readFeatures(json_Zonificacion2025Oficial_66, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zonificacion2025Oficial_66 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zonificacion2025Oficial_66.addFeatures(features_Zonificacion2025Oficial_66);
var lyr_Zonificacion2025Oficial_66 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zonificacion2025Oficial_66, 
                style: style_Zonificacion2025Oficial_66,
                popuplayertitle: 'Zonificacion 2025 Oficial',
                interactive: true,
    title: 'Zonificacion 2025 Oficial<br />\
    <img src="styles/legend/Zonificacion2025Oficial_66_0.png" /> R1 Zona de Conservación y Turismo Costero<br />\
    <img src="styles/legend/Zonificacion2025Oficial_66_1.png" /> R2 Zona Agroforestal y Turismo de Montaña<br />\
    <img src="styles/legend/Zonificacion2025Oficial_66_2.png" /> R3 Zona de Producción Agrícola e Integración Comunitaria<br />\
    <img src="styles/legend/Zonificacion2025Oficial_66_3.png" /> R4 Zona de Manejo Agroecológico y Sustentable<br />\
    <img src="styles/legend/Zonificacion2025Oficial_66_4.png" /> T3 Zona Suburbana<br />\
    <img src="styles/legend/Zonificacion2025Oficial_66_5.png" /> T4 Zona Urbana<br />\
    <img src="styles/legend/Zonificacion2025Oficial_66_6.png" /> T5 Zona Centro Urbano<br />\
    <img src="styles/legend/Zonificacion2025Oficial_66_7.png" /> T6 Zona Núcleo Urbano<br />\
    <img src="styles/legend/Zonificacion2025Oficial_66_8.png" /> Zona Especial  Institucional<br />\
    <img src="styles/legend/Zonificacion2025Oficial_66_9.png" /> Zona Especial Académica<br />\
    <img src="styles/legend/Zonificacion2025Oficial_66_10.png" /> Zona Especial Aeroportuaria<br />\
    <img src="styles/legend/Zonificacion2025Oficial_66_11.png" /> Zona Especial Histórica<br />\
    <img src="styles/legend/Zonificacion2025Oficial_66_12.png" /> <todos los demás valores><br />' });
var format_CatsaCoyolarAhogados_67 = new ol.format.GeoJSON();
var features_CatsaCoyolarAhogados_67 = format_CatsaCoyolarAhogados_67.readFeatures(json_CatsaCoyolarAhogados_67, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CatsaCoyolarAhogados_67 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CatsaCoyolarAhogados_67.addFeatures(features_CatsaCoyolarAhogados_67);
var lyr_CatsaCoyolarAhogados_67 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CatsaCoyolarAhogados_67, 
                style: style_CatsaCoyolarAhogados_67,
                popuplayertitle: 'Catsa-Coyolar-Ahogados',
                interactive: true,
                title: '<img src="styles/legend/CatsaCoyolarAhogados_67.png" /> Catsa-Coyolar-Ahogados'
            });
var format_CicloviasPOTLiberia2025_68 = new ol.format.GeoJSON();
var features_CicloviasPOTLiberia2025_68 = format_CicloviasPOTLiberia2025_68.readFeatures(json_CicloviasPOTLiberia2025_68, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CicloviasPOTLiberia2025_68 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CicloviasPOTLiberia2025_68.addFeatures(features_CicloviasPOTLiberia2025_68);
var lyr_CicloviasPOTLiberia2025_68 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CicloviasPOTLiberia2025_68, 
                style: style_CicloviasPOTLiberia2025_68,
                popuplayertitle: 'Ciclovias POT Liberia 2025',
                interactive: true,
                title: '<img src="styles/legend/CicloviasPOTLiberia2025_68.png" /> Ciclovias POT Liberia 2025'
            });
var format_VialidadPOTLiberia2025_69 = new ol.format.GeoJSON();
var features_VialidadPOTLiberia2025_69 = format_VialidadPOTLiberia2025_69.readFeatures(json_VialidadPOTLiberia2025_69, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VialidadPOTLiberia2025_69 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VialidadPOTLiberia2025_69.addFeatures(features_VialidadPOTLiberia2025_69);
var lyr_VialidadPOTLiberia2025_69 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VialidadPOTLiberia2025_69, 
                style: style_VialidadPOTLiberia2025_69,
                popuplayertitle: 'Vialidad POT Liberia 2025',
                interactive: true,
                title: '<img src="styles/legend/VialidadPOTLiberia2025_69.png" /> Vialidad POT Liberia 2025'
            });
var group_Litopetrofisico = new ol.layer.Group({
                                layers: [lyr_Porosidadypemeabilidadaparente_56,lyr_Perfilesgeologicos_57,lyr_Meteorizaciondematerialgeologico_58,lyr_LitologaCapaNoOficialECOPLAN22kv1_59,lyr_IFAGeoaptitudLitopetrofisico_60,lyr_Factordelineacion_61,lyr_Durezadelmaterialgeologico_62,lyr_Espesordelacapadelsuelo_63,lyr_Contenidoarcilladelsuelo_64,lyr_Consistenciadelmaterialgeologico_65,],
                                fold: 'close',
                                title: 'Litopetrofisico'});
var group_Geodinamicaexterna = new ol.layer.Group({
                                layers: [lyr_Categoriasdependientes_50,lyr_Densidaddedrenaje_51,lyr_Geomorfologia_52,lyr_IFAgeoaptitudporgeodinamicaexterna_53,lyr_Importanciaareasdesedimentcion_54,lyr_Importanciaerosionactiva_55,],
                                fold: 'close',
                                title: 'Geodinamica externa'});
var group_Hidrogeologia = new ol.layer.Group({
                                layers: [lyr_Densidaddedrenaje_41,lyr_Factordelineacion_42,lyr_Factormodelohidrogeologico_43,lyr_IFAGeoaptitudporfactorlhidrogeologico_44,lyr_Indicedelperfilhidrogeologico_45,lyr_Localizaciondemanantialesypozos_46,lyr_Potencialdeinfiltracionenelterreno_47,lyr_Precipitacionpromedioanual_48,lyr_Vulnerabilidadacuiferaacontaminacion_49,],
                                fold: 'close',
                                title: 'Hidrogeologia'});
var group_Estladeras = new ol.layer.Group({
                                layers: [lyr_Direcciondetalud_32,lyr_Espesordecapasdelsuelo_33,lyr_Factordesismiscidad_34,lyr_Importanciadeprocesosdeerosion_35,lyr_Precipitacionpromediomensual_36,lyr_PresenciadefallasDenyeretal_37,lyr_Presenciadefallasgeologicas_38,lyr_Tipodecoberturavegetal_39,lyr_Zonasdegeoaptitudhidrogeologica_40,],
                                fold: 'close',
                                title: 'Est laderas'});
var group_Amenazasnaturales = new ol.layer.Group({
                                layers: [lyr_Amenazaporinundacion_25,lyr_IFAAmenzasnaturales_26,lyr_Amenazavolcanica_27,lyr_PotencialdeafectaciondeTsunamis_28,lyr_Potencialdefracturadesuperficie_29,lyr_Potencialdelicuefacciondelterreno_30,lyr_Potencialdesismicidadlocal_31,],
                                fold: 'close',
                                title: 'Amenazas naturales'});
var group_IFASintegrados = new ol.layer.Group({
                                layers: [lyr_IFAGeoaptitudintegradozonificacion_23,lyr_IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24,],
                                fold: 'close',
                                title: 'IFAS integrados'});
var group_Bioaptitud = new ol.layer.Group({
                                layers: [lyr_APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15,lyr_reasprotegidasCapaNoOficialECOPLAN22kv1_16,lyr_reassujetasPSACapaNoOficialECOPLAN22kv1_17,lyr_BiotopossensiblesCapaNoOficialECOPLAN22kv1_18,lyr_CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19,lyr_IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20,lyr_TiposdecoberturaCapaNoOficialECOPLAN22kv1_21,lyr_ZonasdeVidaCapaOficialCCT22kv1_22,],
                                fold: 'close',
                                title: 'Bioaptitud'});
var group_Edafoaptitud = new ol.layer.Group({
                                layers: [lyr_CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11,lyr_IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12,lyr_PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13,lyr_ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14,],
                                fold: 'close',
                                title: 'Edafoaptitud'});
var group_Antroaptitud = new ol.layer.Group({
                                layers: [lyr_reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1,lyr_reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2,lyr_reasdesarrollodecortoymedianoplazoCapaNoOficialECOPLAN22kv1_3,lyr_CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4,lyr_IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5,lyr_InfraestructuravialCapaNoOficialECOPLAN22kv1_6,lyr_PendientesCapaNoOficialECOPLAN22kv1_7,lyr_SITIOS1_8,lyr_TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9,lyr_UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10,],
                                fold: 'close',
                                title: 'Antroaptitud'});
var group_IFAIntegracion = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'IFA Integracion'});

lyr_googlesatellitehybrid_0.setVisible(true);lyr_reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1.setVisible(false);lyr_reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2.setVisible(false);lyr_reasdesarrollodecortoymedianoplazoCapaNoOficialECOPLAN22kv1_3.setVisible(false);lyr_CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4.setVisible(false);lyr_IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5.setVisible(false);lyr_InfraestructuravialCapaNoOficialECOPLAN22kv1_6.setVisible(false);lyr_PendientesCapaNoOficialECOPLAN22kv1_7.setVisible(false);lyr_SITIOS1_8.setVisible(false);lyr_TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9.setVisible(false);lyr_UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10.setVisible(false);lyr_CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11.setVisible(false);lyr_IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12.setVisible(false);lyr_PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13.setVisible(false);lyr_ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14.setVisible(false);lyr_APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15.setVisible(false);lyr_reasprotegidasCapaNoOficialECOPLAN22kv1_16.setVisible(false);lyr_reassujetasPSACapaNoOficialECOPLAN22kv1_17.setVisible(false);lyr_BiotopossensiblesCapaNoOficialECOPLAN22kv1_18.setVisible(false);lyr_CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19.setVisible(false);lyr_IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20.setVisible(false);lyr_TiposdecoberturaCapaNoOficialECOPLAN22kv1_21.setVisible(false);lyr_ZonasdeVidaCapaOficialCCT22kv1_22.setVisible(false);lyr_IFAGeoaptitudintegradozonificacion_23.setVisible(false);lyr_IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24.setVisible(false);lyr_Amenazaporinundacion_25.setVisible(false);lyr_IFAAmenzasnaturales_26.setVisible(false);lyr_Amenazavolcanica_27.setVisible(false);lyr_PotencialdeafectaciondeTsunamis_28.setVisible(false);lyr_Potencialdefracturadesuperficie_29.setVisible(false);lyr_Potencialdelicuefacciondelterreno_30.setVisible(false);lyr_Potencialdesismicidadlocal_31.setVisible(false);lyr_Direcciondetalud_32.setVisible(false);lyr_Espesordecapasdelsuelo_33.setVisible(false);lyr_Factordesismiscidad_34.setVisible(false);lyr_Importanciadeprocesosdeerosion_35.setVisible(false);lyr_Precipitacionpromediomensual_36.setVisible(false);lyr_PresenciadefallasDenyeretal_37.setVisible(false);lyr_Presenciadefallasgeologicas_38.setVisible(false);lyr_Tipodecoberturavegetal_39.setVisible(false);lyr_Zonasdegeoaptitudhidrogeologica_40.setVisible(false);lyr_Densidaddedrenaje_41.setVisible(false);lyr_Factordelineacion_42.setVisible(false);lyr_Factormodelohidrogeologico_43.setVisible(false);lyr_IFAGeoaptitudporfactorlhidrogeologico_44.setVisible(false);lyr_Indicedelperfilhidrogeologico_45.setVisible(false);lyr_Localizaciondemanantialesypozos_46.setVisible(false);lyr_Potencialdeinfiltracionenelterreno_47.setVisible(false);lyr_Precipitacionpromedioanual_48.setVisible(false);lyr_Vulnerabilidadacuiferaacontaminacion_49.setVisible(false);lyr_Categoriasdependientes_50.setVisible(false);lyr_Densidaddedrenaje_51.setVisible(false);lyr_Geomorfologia_52.setVisible(false);lyr_IFAgeoaptitudporgeodinamicaexterna_53.setVisible(false);lyr_Importanciaareasdesedimentcion_54.setVisible(false);lyr_Importanciaerosionactiva_55.setVisible(false);lyr_Porosidadypemeabilidadaparente_56.setVisible(false);lyr_Perfilesgeologicos_57.setVisible(false);lyr_Meteorizaciondematerialgeologico_58.setVisible(false);lyr_LitologaCapaNoOficialECOPLAN22kv1_59.setVisible(false);lyr_IFAGeoaptitudLitopetrofisico_60.setVisible(false);lyr_Factordelineacion_61.setVisible(false);lyr_Durezadelmaterialgeologico_62.setVisible(false);lyr_Espesordelacapadelsuelo_63.setVisible(false);lyr_Contenidoarcilladelsuelo_64.setVisible(false);lyr_Consistenciadelmaterialgeologico_65.setVisible(false);lyr_Zonificacion2025Oficial_66.setVisible(true);lyr_CatsaCoyolarAhogados_67.setVisible(true);lyr_CicloviasPOTLiberia2025_68.setVisible(true);lyr_VialidadPOTLiberia2025_69.setVisible(true);
var layersList = [lyr_googlesatellitehybrid_0,group_Antroaptitud,group_Edafoaptitud,group_Bioaptitud,group_IFASintegrados,group_Amenazasnaturales,group_Estladeras,group_Hidrogeologia,group_Geodinamicaexterna,group_Litopetrofisico,lyr_Zonificacion2025Oficial_66,lyr_CatsaCoyolarAhogados_67,lyr_CicloviasPOTLiberia2025_68,lyr_VialidadPOTLiberia2025_69];
lyr_reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1.set('fieldAliases', {'TIP_OBJETO': 'TIP_OBJETO', 'ID': 'ID', 'ÁREA (M)': 'ÁREA (M)', 'ÁREA (HA)': 'ÁREA (HA)', });
lyr_reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2.set('fieldAliases', {'ID': 'ID', 'AREA_ha': 'AREA_ha', 'AREA_M': 'AREA_M', 'USO_ANTROP': 'USO_ANTROP', 'DESARROLLO': 'DESARROLLO', });
lyr_reasdesarrollodecortoymedianoplazoCapaNoOficialECOPLAN22kv1_3.set('fieldAliases', {'TIPO': 'TIPO', 'AREA_ha': 'AREA_ha', 'DISTRITO': 'DISTRITO', 'IFA_USOANT': 'IFA_USOANT', 'IFA_DESCRI': 'IFA_DESCRI', 'ID': 'ID', });
lyr_CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4.set('fieldAliases', {'FID_Uso_de': 'FID_Uso_de', 'ID': 'ID', 'AREA_ha': 'AREA_ha', 'AREA_M': 'AREA_M', 'USO_ANTROP': 'USO_ANTROP', 'FID_cuenca': 'FID_cuenca', 'CUENCA': 'CUENCA', 'IFA_PAISAJ': 'IFA_PAISAJ', 'IFA_DESCRI': 'IFA_DESCRI', });
lyr_IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5.set('fieldAliases', {'AREA_ha': 'AREA_ha', 'AREA_M': 'AREA_M', 'TIPO_USO_A': 'TIPO_USO_A', 'IFA_ANTROP': 'IFA_ANTROP', 'USO_ANTROP': 'USO_ANTROP', 'CUENCA': 'CUENCA', 'IFA_PAISAJ': 'IFA_PAISAJ', 'SUMA': 'SUMA', 'IFA_ANTOPO': 'IFA_ANTOPO', 'IFA_DESCRI': 'IFA_DESCRI', });
lyr_InfraestructuravialCapaNoOficialECOPLAN22kv1_6.set('fieldAliases', {'origen': 'origen', 'codigo': 'codigo', 'DESCRIPCIO': 'DESCRIPCIO', 'TIPO': 'TIPO', 'nombre': 'nombre', 'num_ruta': 'num_ruta', 'ID': 'ID', 'LONGITUD_m': 'LONGITUD_m', });
lyr_PendientesCapaNoOficialECOPLAN22kv1_7.set('fieldAliases', {'PENDIENTE': 'PENDIENTE', 'AREA_HA': 'AREA_HA', 'DISTRITO': 'DISTRITO', 'PENDIENTE_': 'PENDIENTE_', 'DESCRIPCIO': 'DESCRIPCIO', });
lyr_SITIOS1_8.set('fieldAliases', {'ID_SITIO': 'ID_SITIO', 'NOMBRE_SIT': 'NOMBRE_SIT', 'CLAVE': 'CLAVE', 'HOJA_CARTO': 'HOJA_CARTO', 'REGION': 'REGION', 'PROVINCIA': 'PROVINCIA', 'TIPO_PROYE': 'TIPO_PROYE', 'TIPO_SITIO': 'TIPO_SITIO', 'TEMPORALID': 'TEMPORALID', 'ID': 'ID', 'DISTRITO': 'DISTRITO', 'AP': 'AP', 'IFA_ARQUEO': 'IFA_ARQUEO', 'IFA_DESCRI': 'IFA_DESCRI', 'USO_ANTROP': 'USO_ANTROP', });
lyr_TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9.set('fieldAliases', {'FID_LITOLO': 'FID_LITOLO', 'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'AREA_M': 'AREA_M', 'ETIQUETA': 'ETIQUETA', 'FID_Tipo_d': 'FID_Tipo_d', 'ID_1': 'ID_1', 'AREA_ha_1': 'AREA_ha_1', 'AREA_M_1': 'AREA_M_1', 'COBERT_BIO': 'COBERT_BIO', 'IFA_DESCRI': 'IFA_DESCRI', 'IFA_COBER': 'IFA_COBER', });
lyr_UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10.set('fieldAliases', {'ID': 'ID', 'AREA_ha': 'AREA_ha', 'AREA_M': 'AREA_M', 'USO_ANTROP': 'USO_ANTROP', });
lyr_CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11.set('fieldAliases', {'NOMBRE': 'NOMBRE', 'SYMBOLO': 'SYMBOLO', 'CAPACIDAD': 'CAPACIDAD', 'TAXONOMYA': 'TAXONOMYA', 'RELIEVE': 'RELIEVE', 'PROFUNDIDA': 'PROFUNDIDA', 'ORDENES': 'ORDENES', 'SUBORDEN': 'SUBORDEN', 'ZONA VIDA': 'ZONA VIDA', 'PENDIENTE': 'PENDIENTE', 'BOSQUE': 'BOSQUE', 'AREA (HA)': 'AREA (HA)', 'IFA_CATUSO': 'IFA_CATUSO', 'ID': 'ID', 'CLASE': 'CLASE', 'CAP_USO': 'CAP_USO', 'IFA_DESCRI': 'IFA_DESCRI', 'DISTRITO': 'DISTRITO', });
lyr_IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12.set('fieldAliases', {'NOMBRE': 'NOMBRE', 'SYMBOLO': 'SYMBOLO', 'TAXONOMYA': 'TAXONOMYA', 'PROFUNDIDA': 'PROFUNDIDA', 'ORDENES': 'ORDENES', 'SUBORDEN': 'SUBORDEN', 'ZONA VIDA': 'ZONA VIDA', 'PENDIENTE': 'PENDIENTE', 'BOSQUE': 'BOSQUE', 'ID': 'ID', 'DISTRITO': 'DISTRITO', 'RELIEVE': 'RELIEVE', 'FERTILIDAD': 'FERTILIDAD', 'IFA_POT_AG': 'IFA_POT_AG', 'CAPACIDAD': 'CAPACIDAD', 'IFA_CATUSO': 'IFA_CATUSO', 'CLASE': 'CLASE', 'CAP_USO': 'CAP_USO', 'SUMA': 'SUMA', 'IFA_EDAFO': 'IFA_EDAFO', 'IFA_EDAF_D': 'IFA_EDAF_D', 'AREA_M': 'AREA_M', 'AREA_HA': 'AREA_HA', });
lyr_PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_INFILT': 'IFA_INFILT', 'DESCRIPC': 'DESCRIPC', 'AREA_M': 'AREA_M', });
lyr_ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14.set('fieldAliases', {'NOMBRE': 'NOMBRE', 'SYMBOLO': 'SYMBOLO', 'TAXONOMYA': 'TAXONOMYA', 'PROFUNDIDA': 'PROFUNDIDA', 'ORDENES': 'ORDENES', 'SUBORDEN': 'SUBORDEN', 'AREA (HA)': 'AREA (HA)', 'ID': 'ID', 'DISTRITO': 'DISTRITO', 'AREA_M': 'AREA_M', });
lyr_APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15.set('fieldAliases', {'TIP_OBJETO': 'TIP_OBJETO', 'NOMBRE': 'NOMBRE', 'TIPO_AP': 'TIPO_AP', 'AREA_ha': 'AREA_ha', 'AREA_M2': 'AREA_M2', });
lyr_reasprotegidasCapaNoOficialECOPLAN22kv1_16.set('fieldAliases', {'NOMBRE': 'NOMBRE', 'CAT_MANEJ': 'CAT_MANEJ', 'nombre_ac': 'nombre_ac', 'IFA_CATMAN': 'IFA_CATMAN', 'IFA_DESCRI': 'IFA_DESCRI', 'AREA_M': 'AREA_M', 'AREA_HA': 'AREA_HA', });
lyr_reassujetasPSACapaNoOficialECOPLAN22kv1_17.set('fieldAliases', {'contrato': 'contrato', 'actividad': 'actividad', 'areapsa': 'areapsa', 'arbolespsa': 'arbolespsa', 'arbpsa': 'arbpsa', 'layer': 'layer', 'path': 'path', });
lyr_BiotopossensiblesCapaNoOficialECOPLAN22kv1_18.set('fieldAliases', {'ID': 'ID', 'AREA_ha': 'AREA_ha', 'AREA_M': 'AREA_M', 'COBERT_BIO': 'COBERT_BIO', });
lyr_CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19.set('fieldAliases', {'AREA_ha': 'AREA_ha', 'AREA_M': 'AREA_M', 'USO_ANTROP': 'USO_ANTROP', 'COBERT_BIO': 'COBERT_BIO', 'nombre_cb': 'nombre_cb', 'CATEGO_CB': 'CATEGO_CB', 'IFA_CORRED': 'IFA_CORRED', 'IFA_DESCRI': 'IFA_DESCRI', });
lyr_IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20.set('fieldAliases', {'AREA_ha': 'AREA_ha', 'AREA_M': 'AREA_M', 'USO_ANTROP': 'USO_ANTROP', 'COBERT_BIO': 'COBERT_BIO', 'IFA_COBERT': 'IFA_COBERT', 'NOMBRE': 'NOMBRE', 'CAT_MANEJ': 'CAT_MANEJ', 'nombre_ac': 'nombre_ac', 'IFA_CATMAN': 'IFA_CATMAN', 'nombre_cb': 'nombre_cb', 'CATEGO_CB': 'CATEGO_CB', 'IFA_CORRED': 'IFA_CORRED', 'SUMA': 'SUMA', 'IFA_BIOAPT': 'IFA_BIOAPT', 'IFA_DESCRI': 'IFA_DESCRI', });
lyr_TiposdecoberturaCapaNoOficialECOPLAN22kv1_21.set('fieldAliases', {'ID': 'ID', 'AREA_ha': 'AREA_ha', 'AREA_M': 'AREA_M', 'USO_ANTROP': 'USO_ANTROP', 'COBERT_BIO': 'COBERT_BIO', 'IFA_COBERT': 'IFA_COBERT', 'IFA_DESCRI': 'IFA_DESCRI', });
lyr_ZonasdeVidaCapaOficialCCT22kv1_22.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'AREA_M': 'AREA_M', 'ACTI_HIDRO': 'ACTI_HIDRO', 'IFA_DES_HI': 'IFA_DES_HI', });
lyr_IFAGeoaptitudintegradozonificacion_23.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_INFILT': 'IFA_INFILT', 'AREA_M': 'AREA_M', 'IFA_LINEAC': 'IFA_LINEAC', 'IFA_DRENAJ': 'IFA_DRENAJ', 'IFA_PERFIL': 'IFA_PERFIL', 'SUMA': 'SUMA', 'IFA_HIDROG': 'IFA_HIDROG', 'IFA_DES_HI': 'IFA_DES_HI', });
lyr_IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_INFILT': 'IFA_INFILT', 'AREA_M': 'AREA_M', 'IFA_LINEAC': 'IFA_LINEAC', 'IFA_DRENAJ': 'IFA_DRENAJ', 'IFA_PERFIL': 'IFA_PERFIL', 'SUMA': 'SUMA', 'IFA_HIDROG': 'IFA_HIDROG', 'IFA_DES_HI': 'IFA_DES_HI', });
lyr_Amenazaporinundacion_25.set('fieldAliases', {'IFA_INUNDA': 'IFA_INUNDA', 'DESCRIP': 'DESCRIP', 'CODIGO_3': 'CODIGO_3', 'UNIDADES_2': 'UNIDADES_2', 'EDAD_3': 'EDAD_3', 'DESCRIPC_2': 'DESCRIPC_2', 'DISTRITO_3': 'DISTRITO_3', 'AREA_M': 'AREA_M', 'AREA_HA': 'AREA_HA', });
lyr_IFAAmenzasnaturales_26.set('fieldAliases', {'IFA_SISREG': 'IFA_SISREG', 'UNIDADES_G': 'UNIDADES_G', 'DISTRITO': 'DISTRITO', 'UNIDADES_1': 'UNIDADES_1', 'DISTRITO_5': 'DISTRITO_5', 'IFA_SISLOC': 'IFA_SISLOC', 'IFA_TSUNAM': 'IFA_TSUNAM', 'ID': 'ID', 'UNIDADES_2': 'UNIDADES_2', 'DISTRITO_4': 'DISTRITO_4', 'IFA_VOLCAN': 'IFA_VOLCAN', 'IFA_INUNDA': 'IFA_INUNDA', 'UNIDADES_3': 'UNIDADES_3', 'DISTRITO_3': 'DISTRITO_3', 'IFA_FRACTU': 'IFA_FRACTU', 'UNIDADES_4': 'UNIDADES_4', 'DISTRITO_2': 'DISTRITO_2', 'UNIDADES_5': 'UNIDADES_5', 'IFA_LICUEF': 'IFA_LICUEF', 'AREA_M': 'AREA_M', 'SUMA': 'SUMA', 'IFA_AMENZA': 'IFA_AMENZA', 'IFA_DESCRI': 'IFA_DESCRI', 'AREA_HA': 'AREA_HA', });
lyr_Amenazavolcanica_27.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_VOLCAN': 'IFA_VOLCAN', 'DESCRIP': 'DESCRIP', 'AREA_M2': 'AREA_M2', });
lyr_PotencialdeafectaciondeTsunamis_28.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_INFILT': 'IFA_INFILT', 'DESCRIPC': 'DESCRIPC', 'AREA_M': 'AREA_M', });
lyr_Potencialdefracturadesuperficie_29.set('fieldAliases', {'id': 'id', 'IFA_FRACTU': 'IFA_FRACTU', 'IFA_DESCRI': 'IFA_DESCRI', 'ID_2': 'ID_2', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'AREA_M': 'AREA_M', 'ETIQUETA': 'ETIQUETA', });
lyr_Potencialdelicuefacciondelterreno_30.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_LICUEF': 'IFA_LICUEF', 'DESCRIP': 'DESCRIP', 'AREA_M': 'AREA_M', });
lyr_Potencialdesismicidadlocal_31.set('fieldAliases', {'Id': 'Id', 'gridcode': 'gridcode', 'IFA_nom': 'IFA_nom', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_SISLOC': 'IFA_SISLOC', 'DESCRIP': 'DESCRIP', 'AREA_M': 'AREA_M', });
lyr_Direcciondetalud_32.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_TALUD': 'IFA_TALUD', 'DESCRIP': 'DESCRIP', 'AREA_M': 'AREA_M', });
lyr_Espesordecapasdelsuelo_33.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_ESPESO': 'IFA_ESPESO', 'DESCRIO': 'DESCRIO', 'AREA_M': 'AREA_M', });
lyr_Factordesismiscidad_34.set('fieldAliases', {'Id': 'Id', 'gridcode': 'gridcode', 'IFA_nom': 'IFA_nom', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_SISLOC': 'IFA_SISLOC', 'DESCRIP': 'DESCRIP', 'AREA_M': 'AREA_M', });
lyr_Importanciadeprocesosdeerosion_35.set('fieldAliases', {'AREA_HA': 'AREA_HA', 'DISTRITO': 'DISTRITO', 'IFA_EROSIO': 'IFA_EROSIO', 'DESCRIPCIO': 'DESCRIPCIO', 'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'AREA_M': 'AREA_M', });
lyr_Precipitacionpromediomensual_36.set('fieldAliases', {'id': 'id', 'area': 'area', 'perimetro': 'perimetro', 'hectareas': 'hectareas', 'isoyetas1': 'isoyetas1', 'isoyetas': 'isoyetas', 'sq_km': 'sq_km', 'valor': 'valor', 'isoyetas_c': 'isoyetas_c', 'ID_2': 'ID_2', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_PRECIP': 'IFA_PRECIP', 'DESCRIP': 'DESCRIP', 'AREA_M': 'AREA_M', });
lyr_PresenciadefallasDenyeretal_37.set('fieldAliases', {'id': 'id', 'IFA_FRACTU': 'IFA_FRACTU', 'IFA_DESCRI': 'IFA_DESCRI', 'ID_2': 'ID_2', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'AREA_M': 'AREA_M', 'ETIQUETA': 'ETIQUETA', });
lyr_Presenciadefallasgeologicas_38.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'CANTÓN': 'CANTÓN', 'IFA_POTFRA': 'IFA_POTFRA', 'AREA_M': 'AREA_M', 'IFA_DESCRI': 'IFA_DESCRI', 'AREA_M2': 'AREA_M2', });
lyr_Tipodecoberturavegetal_39.set('fieldAliases', {'FID_LITOLO': 'FID_LITOLO', 'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'AREA_M': 'AREA_M', 'ETIQUETA': 'ETIQUETA', 'FID_Tipo_d': 'FID_Tipo_d', 'ID_1': 'ID_1', 'AREA_ha_1': 'AREA_ha_1', 'AREA_M_1': 'AREA_M_1', 'COBERT_BIO': 'COBERT_BIO', 'IFA_DESCRI': 'IFA_DESCRI', 'IFA_COBER': 'IFA_COBER', });
lyr_Zonasdegeoaptitudhidrogeologica_40.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'AREA_M': 'AREA_M', 'ACTI_HIDRO': 'ACTI_HIDRO', 'IFA_DES_HI': 'IFA_DES_HI', });
lyr_Densidaddedrenaje_41.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'fid': 'fid', 'DN': 'DN', 'IFA_DRENAJ': 'IFA_DRENAJ', 'DESCRIP': 'DESCRIP', 'AREA_M2': 'AREA_M2', });
lyr_Factordelineacion_42.set('fieldAliases', {'Id': 'Id', 'gridcode': 'gridcode', 'IFA_nom': 'IFA_nom', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_SISLOC': 'IFA_SISLOC', 'DESCRIP': 'DESCRIP', 'AREA_M': 'AREA_M', });
lyr_Factormodelohidrogeologico_43.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'AREA_M': 'AREA_M', 'IFA_HIDROG': 'IFA_HIDROG', 'IFA_DESCRI': 'IFA_DESCRI', });
lyr_IFAGeoaptitudporfactorlhidrogeologico_44.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_INFILT': 'IFA_INFILT', 'AREA_M': 'AREA_M', 'IFA_LINEAC': 'IFA_LINEAC', 'IFA_DRENAJ': 'IFA_DRENAJ', 'IFA_PERFIL': 'IFA_PERFIL', 'SUMA': 'SUMA', 'IFA_HIDROG': 'IFA_HIDROG', 'IFA_DES_HI': 'IFA_DES_HI', });
lyr_Indicedelperfilhidrogeologico_45.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_PERFIL': 'IFA_PERFIL', 'DESCRIPC': 'DESCRIPC', 'AREA_M': 'AREA_M', });
lyr_Localizaciondemanantialesypozos_46.set('fieldAliases', {'ID': 'ID', 'CAUDAL_ACU': 'CAUDAL_ACU', 'CAUDAL_TUR': 'CAUDAL_TUR', 'CAUDAL_RIE': 'CAUDAL_RIE', 'CAUDAL_IND': 'CAUDAL_IND', 'CAUDAL_FUE': 'CAUDAL_FUE', 'CAUDAL_COM': 'CAUDAL_COM', 'CAUDAL_CON': 'CAUDAL_CON', 'CAUDAL_AGR': 'CAUDAL_AGR', 'CAUDAL_A_1': 'CAUDAL_A_1', 'PROVINCIA': 'PROVINCIA', 'CANTON': 'CANTON', 'DISTRITO': 'DISTRITO', 'LATITUD_WG': 'LATITUD_WG', 'LONGITUD_W': 'LONGITUD_W', 'LATITUD_CR': 'LATITUD_CR', 'LONGITUD_C': 'LONGITUD_C', 'LATITUD_LA': 'LATITUD_LA', 'LONGITUD_L': 'LONGITUD_L', 'NOMBRE_FUE': 'NOMBRE_FUE', 'NUMERO_POZ': 'NUMERO_POZ', 'NUMERO_TOM': 'NUMERO_TOM', 'TIPO_FUENT': 'TIPO_FUENT', 'FECHA_VENC': 'FECHA_VENC', 'FECHA_OTOR': 'FECHA_OTOR', 'FECHA_APER': 'FECHA_APER', 'TRAMITE_AC': 'TRAMITE_AC', 'ESTADO_EXP': 'ESTADO_EXP', 'TIPO_EXPED': 'TIPO_EXPED', 'COD_TIPO_E': 'COD_TIPO_E', 'ID_EXPEDIE': 'ID_EXPEDIE', 'RAZON_SOCI': 'RAZON_SOCI', 'CEDULA': 'CEDULA', });
lyr_Potencialdeinfiltracionenelterreno_47.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_INFILT': 'IFA_INFILT', 'DESCRIPC': 'DESCRIPC', 'AREA_M': 'AREA_M', });
lyr_Precipitacionpromedioanual_48.set('fieldAliases', {'id': 'id', 'area': 'area', 'perimetro': 'perimetro', 'hectareas': 'hectareas', 'isoyetas1': 'isoyetas1', 'isoyetas': 'isoyetas', 'sq_km': 'sq_km', 'valor': 'valor', 'isoyetas_c': 'isoyetas_c', 'ID_2': 'ID_2', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_PRECIP': 'IFA_PRECIP', 'DESCRIP': 'DESCRIP', 'AREA_M': 'AREA_M', });
lyr_Vulnerabilidadacuiferaacontaminacion_49.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'AREA_M': 'AREA_M', 'Gra_Confin': 'Gra_Confin', 'Lit_Z_N_Sa': 'Lit_Z_N_Sa', 'Pro_N_Agua': 'Pro_N_Agua', 'Vulnerabil': 'Vulnerabil', 'Descri_God': 'Descri_God', });
lyr_Categoriasdependientes_50.set('fieldAliases', {'PENDIENTE': 'PENDIENTE', 'AREA_HA': 'AREA_HA', 'UNIDA_GEOM': 'UNIDA_GEOM', 'DISTRITO': 'DISTRITO', 'IFA_PENDIE': 'IFA_PENDIE', 'DESCRIPCIO': 'DESCRIPCIO', });
lyr_Densidaddedrenaje_51.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'fid': 'fid', 'DN': 'DN', 'IFA_DRENAJ': 'IFA_DRENAJ', 'DESCRIP': 'DESCRIP', 'AREA_M2': 'AREA_M2', });
lyr_Geomorfologia_52.set('fieldAliases', {'PENDIENTE': 'PENDIENTE', 'AREA_HA': 'AREA_HA', 'UNIDA_GEOM': 'UNIDA_GEOM', 'DISTRITO': 'DISTRITO', 'PORCENTAJE': 'PORCENTAJE', 'AREA_M': 'AREA_M', });
lyr_IFAgeoaptitudporgeodinamicaexterna_53.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_INFILT': 'IFA_INFILT', 'AREA_M': 'AREA_M', 'IFA_LINEAC': 'IFA_LINEAC', 'IFA_DRENAJ': 'IFA_DRENAJ', 'IFA_PERFIL': 'IFA_PERFIL', 'SUMA': 'SUMA', 'IFA_HIDROG': 'IFA_HIDROG', 'IFA_DES_HI': 'IFA_DES_HI', });
lyr_Importanciaareasdesedimentcion_54.set('fieldAliases', {'AREA_HA': 'AREA_HA', 'DISTRITO': 'DISTRITO', 'IFA_EROSIO': 'IFA_EROSIO', 'DESCRIPCIO': 'DESCRIPCIO', 'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'AREA_M': 'AREA_M', });
lyr_Importanciaerosionactiva_55.set('fieldAliases', {'AREA_HA': 'AREA_HA', 'UNIDA_GEOM': 'UNIDA_GEOM', 'DISTRITO': 'DISTRITO', 'IFA_EROSIO': 'IFA_EROSIO', 'DESCRIPCIO': 'DESCRIPCIO', 'AREA_M2': 'AREA_M2', });
lyr_Porosidadypemeabilidadaparente_56.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_POROSI': 'IFA_POROSI', 'DESCRIO': 'DESCRIO', 'AREA_M': 'AREA_M', });
lyr_Perfilesgeologicos_57.set('fieldAliases', {'id': 'id', 'Segmento': 'Segmento', });
lyr_Meteorizaciondematerialgeologico_58.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_METEOR': 'IFA_METEOR', 'DESCRIO': 'DESCRIO', 'AREA_M': 'AREA_M', });
lyr_LitologaCapaNoOficialECOPLAN22kv1_59.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'AREA_M': 'AREA_M', 'ETIQUETA': 'ETIQUETA', });
lyr_IFAGeoaptitudLitopetrofisico_60.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_INFILT': 'IFA_INFILT', 'AREA_M': 'AREA_M', 'IFA_LINEAC': 'IFA_LINEAC', 'IFA_DRENAJ': 'IFA_DRENAJ', 'IFA_PERFIL': 'IFA_PERFIL', 'SUMA': 'SUMA', 'IFA_HIDROG': 'IFA_HIDROG', 'IFA_DES_HI': 'IFA_DES_HI', });
lyr_Factordelineacion_61.set('fieldAliases', {'Id': 'Id', 'gridcode': 'gridcode', 'IFA_nom': 'IFA_nom', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_SISLOC': 'IFA_SISLOC', 'DESCRIP': 'DESCRIP', 'AREA_M': 'AREA_M', });
lyr_Durezadelmaterialgeologico_62.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_DUREZA': 'IFA_DUREZA', 'DESCRIO': 'DESCRIO', 'AREA_M': 'AREA_M', });
lyr_Espesordelacapadelsuelo_63.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_ESPESO': 'IFA_ESPESO', 'DESCRIO': 'DESCRIO', 'AREA_M': 'AREA_M', });
lyr_Contenidoarcilladelsuelo_64.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_ARCILL': 'IFA_ARCILL', 'DESCRICIO': 'DESCRICIO', 'AREA_M': 'AREA_M', });
lyr_Consistenciadelmaterialgeologico_65.set('fieldAliases', {'ID': 'ID', 'CODIGO': 'CODIGO', 'UNIDADES_G': 'UNIDADES_G', 'EDAD': 'EDAD', 'DESCRIPCIO': 'DESCRIPCIO', 'DISTRITO': 'DISTRITO', 'AREA_HA': 'AREA_HA', 'IFA_CONCIS': 'IFA_CONCIS', 'DESCRIO': 'DESCRIO', 'AREA_M': 'AREA_M', });
lyr_Zonificacion2025Oficial_66.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'AREA_HA': 'AREA_HA', 'TRANSECTO': 'TRANSECTO', 'ID': 'ID', 'ETIQUETA': 'ETIQUETA', 'AREA_M': 'AREA_M', 'AREA_KM': 'AREA_KM', 'Shape__Are': 'Shape__Are', 'Shape__Len': 'Shape__Len', 'largo_manz': 'largo_manz', 'ancho_manz': 'ancho_manz', 'area_lote_': 'area_lote_', 'frente_lot': 'frente_lot', 'cobertura_': 'cobertura_', 'cobertur_1': 'cobertur_1', 'area_verde': 'area_verde', 'altura_bas': 'altura_bas', 'altura_inc': 'altura_inc', 'altura_max': 'altura_max', 'retiro_fro': 'retiro_fro', 'retiro_lat': 'retiro_lat', 'retiro_l_1': 'retiro_l_1', 'retiro_l_2': 'retiro_l_2', 'retiro_pos': 'retiro_pos', 'retiros_ru': 'retiros_ru', 'estacionam': 'estacionam', 'estacion_1': 'estacion_1', 'estacion_2': 'estacion_2', 'estacion_3': 'estacion_3', 'estacion_4': 'estacion_4', 'adosamient': 'adosamient', 'retiro_par': 'retiro_par', 'retiro_via': 'retiro_via', });
lyr_CatsaCoyolarAhogados_67.set('fieldAliases', {'id': 'id', 'Nombre': 'Nombre', 'LongKm': 'LongKm', });
lyr_CicloviasPOTLiberia2025_68.set('fieldAliases', {'id': 'id', 'LongKm': 'LongKm', });
lyr_VialidadPOTLiberia2025_69.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'Name': 'Name', 'Shape__Len': 'Shape__Len', });
lyr_reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1.set('fieldImages', {'TIP_OBJETO': 'TextEdit', 'ID': 'TextEdit', 'ÁREA (M)': 'TextEdit', 'ÁREA (HA)': 'TextEdit', });
lyr_reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2.set('fieldImages', {'ID': 'TextEdit', 'AREA_ha': 'TextEdit', 'AREA_M': 'TextEdit', 'USO_ANTROP': 'TextEdit', 'DESARROLLO': 'TextEdit', });
lyr_reasdesarrollodecortoymedianoplazoCapaNoOficialECOPLAN22kv1_3.set('fieldImages', {'TIPO': 'TextEdit', 'AREA_ha': 'TextEdit', 'DISTRITO': 'TextEdit', 'IFA_USOANT': 'TextEdit', 'IFA_DESCRI': 'TextEdit', 'ID': 'TextEdit', });
lyr_CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4.set('fieldImages', {'FID_Uso_de': 'TextEdit', 'ID': 'TextEdit', 'AREA_ha': 'TextEdit', 'AREA_M': 'TextEdit', 'USO_ANTROP': 'TextEdit', 'FID_cuenca': 'TextEdit', 'CUENCA': 'TextEdit', 'IFA_PAISAJ': 'TextEdit', 'IFA_DESCRI': 'TextEdit', });
lyr_IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5.set('fieldImages', {'AREA_ha': 'TextEdit', 'AREA_M': 'TextEdit', 'TIPO_USO_A': 'TextEdit', 'IFA_ANTROP': 'TextEdit', 'USO_ANTROP': 'TextEdit', 'CUENCA': 'TextEdit', 'IFA_PAISAJ': 'TextEdit', 'SUMA': 'TextEdit', 'IFA_ANTOPO': 'TextEdit', 'IFA_DESCRI': 'TextEdit', });
lyr_InfraestructuravialCapaNoOficialECOPLAN22kv1_6.set('fieldImages', {'origen': 'TextEdit', 'codigo': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'TIPO': 'TextEdit', 'nombre': 'TextEdit', 'num_ruta': 'TextEdit', 'ID': 'TextEdit', 'LONGITUD_m': 'TextEdit', });
lyr_PendientesCapaNoOficialECOPLAN22kv1_7.set('fieldImages', {'PENDIENTE': 'Range', 'AREA_HA': 'TextEdit', 'DISTRITO': 'TextEdit', 'PENDIENTE_': 'TextEdit', 'DESCRIPCIO': 'TextEdit', });
lyr_SITIOS1_8.set('fieldImages', {'ID_SITIO': 'TextEdit', 'NOMBRE_SIT': 'TextEdit', 'CLAVE': 'TextEdit', 'HOJA_CARTO': 'TextEdit', 'REGION': 'TextEdit', 'PROVINCIA': 'TextEdit', 'TIPO_PROYE': 'TextEdit', 'TIPO_SITIO': 'TextEdit', 'TEMPORALID': 'TextEdit', 'ID': 'TextEdit', 'DISTRITO': 'TextEdit', 'AP': 'TextEdit', 'IFA_ARQUEO': 'TextEdit', 'IFA_DESCRI': 'TextEdit', 'USO_ANTROP': 'TextEdit', });
lyr_TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9.set('fieldImages', {'FID_LITOLO': '', 'ID': '', 'CODIGO': '', 'UNIDADES_G': '', 'EDAD': '', 'DESCRIPCIO': '', 'DISTRITO': '', 'AREA_HA': '', 'AREA_M': 'TextEdit', 'ETIQUETA': '', 'FID_Tipo_d': '', 'ID_1': '', 'AREA_ha_1': '', 'AREA_M_1': '', 'COBERT_BIO': '', 'IFA_DESCRI': 'TextEdit', 'IFA_COBER': '', });
lyr_UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10.set('fieldImages', {'ID': 'TextEdit', 'AREA_ha': 'TextEdit', 'AREA_M': 'TextEdit', 'USO_ANTROP': 'TextEdit', });
lyr_CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11.set('fieldImages', {'NOMBRE': 'TextEdit', 'SYMBOLO': 'TextEdit', 'CAPACIDAD': 'TextEdit', 'TAXONOMYA': 'TextEdit', 'RELIEVE': 'TextEdit', 'PROFUNDIDA': 'TextEdit', 'ORDENES': 'TextEdit', 'SUBORDEN': 'TextEdit', 'ZONA VIDA': 'TextEdit', 'PENDIENTE': 'TextEdit', 'BOSQUE': 'TextEdit', 'AREA (HA)': 'TextEdit', 'IFA_CATUSO': 'TextEdit', 'ID': 'TextEdit', 'CLASE': 'TextEdit', 'CAP_USO': 'TextEdit', 'IFA_DESCRI': 'TextEdit', 'DISTRITO': 'TextEdit', });
lyr_IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12.set('fieldImages', {'NOMBRE': 'TextEdit', 'SYMBOLO': 'TextEdit', 'TAXONOMYA': 'TextEdit', 'PROFUNDIDA': 'TextEdit', 'ORDENES': 'TextEdit', 'SUBORDEN': 'TextEdit', 'ZONA VIDA': 'TextEdit', 'PENDIENTE': 'TextEdit', 'BOSQUE': 'TextEdit', 'ID': 'TextEdit', 'DISTRITO': 'TextEdit', 'RELIEVE': 'TextEdit', 'FERTILIDAD': 'TextEdit', 'IFA_POT_AG': 'TextEdit', 'CAPACIDAD': 'TextEdit', 'IFA_CATUSO': 'TextEdit', 'CLASE': 'TextEdit', 'CAP_USO': 'TextEdit', 'SUMA': 'TextEdit', 'IFA_EDAFO': 'TextEdit', 'IFA_EDAF_D': 'TextEdit', 'AREA_M': 'TextEdit', 'AREA_HA': 'TextEdit', });
lyr_PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': '', 'UNIDADES_G': '', 'EDAD': '', 'DESCRIPCIO': '', 'DISTRITO': 'TextEdit', 'AREA_HA': '', 'IFA_INFILT': '', 'DESCRIPC': '', 'AREA_M': 'TextEdit', });
lyr_ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14.set('fieldImages', {'NOMBRE': 'TextEdit', 'SYMBOLO': 'TextEdit', 'TAXONOMYA': 'TextEdit', 'PROFUNDIDA': 'TextEdit', 'ORDENES': 'TextEdit', 'SUBORDEN': 'TextEdit', 'AREA (HA)': 'TextEdit', 'ID': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_M': 'TextEdit', });
lyr_APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15.set('fieldImages', {'TIP_OBJETO': 'TextEdit', 'NOMBRE': 'TextEdit', 'TIPO_AP': 'TextEdit', 'AREA_ha': 'TextEdit', 'AREA_M2': 'TextEdit', });
lyr_reasprotegidasCapaNoOficialECOPLAN22kv1_16.set('fieldImages', {'NOMBRE': 'TextEdit', 'CAT_MANEJ': 'TextEdit', 'nombre_ac': 'TextEdit', 'IFA_CATMAN': 'TextEdit', 'IFA_DESCRI': 'TextEdit', 'AREA_M': 'TextEdit', 'AREA_HA': 'TextEdit', });
lyr_reassujetasPSACapaNoOficialECOPLAN22kv1_17.set('fieldImages', {'contrato': 'TextEdit', 'actividad': 'TextEdit', 'areapsa': 'TextEdit', 'arbolespsa': 'TextEdit', 'arbpsa': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_BiotopossensiblesCapaNoOficialECOPLAN22kv1_18.set('fieldImages', {'ID': 'TextEdit', 'AREA_ha': 'TextEdit', 'AREA_M': 'TextEdit', 'COBERT_BIO': 'TextEdit', });
lyr_CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19.set('fieldImages', {'AREA_ha': 'TextEdit', 'AREA_M': 'TextEdit', 'USO_ANTROP': 'TextEdit', 'COBERT_BIO': 'TextEdit', 'nombre_cb': 'TextEdit', 'CATEGO_CB': 'TextEdit', 'IFA_CORRED': 'TextEdit', 'IFA_DESCRI': 'TextEdit', });
lyr_IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20.set('fieldImages', {'AREA_ha': 'TextEdit', 'AREA_M': 'TextEdit', 'USO_ANTROP': 'TextEdit', 'COBERT_BIO': 'TextEdit', 'IFA_COBERT': 'TextEdit', 'NOMBRE': 'TextEdit', 'CAT_MANEJ': 'TextEdit', 'nombre_ac': 'TextEdit', 'IFA_CATMAN': 'TextEdit', 'nombre_cb': 'TextEdit', 'CATEGO_CB': 'TextEdit', 'IFA_CORRED': 'TextEdit', 'SUMA': 'TextEdit', 'IFA_BIOAPT': 'TextEdit', 'IFA_DESCRI': 'TextEdit', });
lyr_TiposdecoberturaCapaNoOficialECOPLAN22kv1_21.set('fieldImages', {'ID': 'TextEdit', 'AREA_ha': 'TextEdit', 'AREA_M': 'TextEdit', 'USO_ANTROP': 'TextEdit', 'COBERT_BIO': 'TextEdit', 'IFA_COBERT': 'TextEdit', 'IFA_DESCRI': 'TextEdit', });
lyr_ZonasdeVidaCapaOficialCCT22kv1_22.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': '', 'UNIDADES_G': '', 'EDAD': '', 'DESCRIPCIO': '', 'DISTRITO': '', 'AREA_HA': '', 'AREA_M': '', 'ACTI_HIDRO': '', 'IFA_DES_HI': '', });
lyr_IFAGeoaptitudintegradozonificacion_23.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_INFILT': '', 'AREA_M': 'TextEdit', 'IFA_LINEAC': '', 'IFA_DRENAJ': '', 'IFA_PERFIL': '', 'SUMA': 'TextEdit', 'IFA_HIDROG': 'TextEdit', 'IFA_DES_HI': '', });
lyr_IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_INFILT': '', 'AREA_M': 'TextEdit', 'IFA_LINEAC': '', 'IFA_DRENAJ': '', 'IFA_PERFIL': '', 'SUMA': 'TextEdit', 'IFA_HIDROG': 'TextEdit', 'IFA_DES_HI': '', });
lyr_Amenazaporinundacion_25.set('fieldImages', {'IFA_INUNDA': 'TextEdit', 'DESCRIP': 'TextEdit', 'CODIGO_3': 'TextEdit', 'UNIDADES_2': 'TextEdit', 'EDAD_3': 'TextEdit', 'DESCRIPC_2': 'TextEdit', 'DISTRITO_3': 'TextEdit', 'AREA_M': 'TextEdit', 'AREA_HA': 'TextEdit', });
lyr_IFAAmenzasnaturales_26.set('fieldImages', {'IFA_SISREG': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'DISTRITO': 'TextEdit', 'UNIDADES_1': 'TextEdit', 'DISTRITO_5': 'TextEdit', 'IFA_SISLOC': 'TextEdit', 'IFA_TSUNAM': 'TextEdit', 'ID': 'TextEdit', 'UNIDADES_2': 'TextEdit', 'DISTRITO_4': 'TextEdit', 'IFA_VOLCAN': 'TextEdit', 'IFA_INUNDA': 'TextEdit', 'UNIDADES_3': 'TextEdit', 'DISTRITO_3': 'TextEdit', 'IFA_FRACTU': 'TextEdit', 'UNIDADES_4': 'TextEdit', 'DISTRITO_2': 'TextEdit', 'UNIDADES_5': 'TextEdit', 'IFA_LICUEF': 'TextEdit', 'AREA_M': 'TextEdit', 'SUMA': 'TextEdit', 'IFA_AMENZA': 'TextEdit', 'IFA_DESCRI': 'TextEdit', 'AREA_HA': 'TextEdit', });
lyr_Amenazavolcanica_27.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_VOLCAN': 'TextEdit', 'DESCRIP': 'TextEdit', 'AREA_M2': 'TextEdit', });
lyr_PotencialdeafectaciondeTsunamis_28.set('fieldImages', {'ID': '', 'CODIGO': '', 'UNIDADES_G': '', 'EDAD': '', 'DESCRIPCIO': '', 'DISTRITO': '', 'AREA_HA': 'TextEdit', 'IFA_INFILT': '', 'DESCRIPC': '', 'AREA_M': '', });
lyr_Potencialdefracturadesuperficie_29.set('fieldImages', {'id': 'TextEdit', 'IFA_FRACTU': 'TextEdit', 'IFA_DESCRI': 'TextEdit', 'ID_2': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'AREA_M': 'TextEdit', 'ETIQUETA': 'TextEdit', });
lyr_Potencialdelicuefacciondelterreno_30.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_LICUEF': 'TextEdit', 'DESCRIP': 'TextEdit', 'AREA_M': 'TextEdit', });
lyr_Potencialdesismicidadlocal_31.set('fieldImages', {'Id': 'TextEdit', 'gridcode': 'TextEdit', 'IFA_nom': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_SISLOC': 'TextEdit', 'DESCRIP': 'TextEdit', 'AREA_M': 'TextEdit', });
lyr_Direcciondetalud_32.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_TALUD': 'TextEdit', 'DESCRIP': 'TextEdit', 'AREA_M': 'TextEdit', });
lyr_Espesordecapasdelsuelo_33.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_ESPESO': 'TextEdit', 'DESCRIO': '', 'AREA_M': 'TextEdit', });
lyr_Factordesismiscidad_34.set('fieldImages', {'Id': 'TextEdit', 'gridcode': 'TextEdit', 'IFA_nom': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_SISLOC': 'TextEdit', 'DESCRIP': 'TextEdit', 'AREA_M': 'TextEdit', });
lyr_Importanciadeprocesosdeerosion_35.set('fieldImages', {'AREA_HA': 'TextEdit', 'DISTRITO': 'TextEdit', 'IFA_EROSIO': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'AREA_M': 'TextEdit', });
lyr_Precipitacionpromediomensual_36.set('fieldImages', {'id': 'TextEdit', 'area': 'TextEdit', 'perimetro': 'TextEdit', 'hectareas': 'TextEdit', 'isoyetas1': 'TextEdit', 'isoyetas': 'TextEdit', 'sq_km': 'TextEdit', 'valor': 'TextEdit', 'isoyetas_c': 'TextEdit', 'ID_2': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_PRECIP': 'TextEdit', 'DESCRIP': 'TextEdit', 'AREA_M': 'TextEdit', });
lyr_PresenciadefallasDenyeretal_37.set('fieldImages', {'id': 'TextEdit', 'IFA_FRACTU': 'TextEdit', 'IFA_DESCRI': 'TextEdit', 'ID_2': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'AREA_M': 'TextEdit', 'ETIQUETA': 'TextEdit', });
lyr_Presenciadefallasgeologicas_38.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'CANTÓN': 'TextEdit', 'IFA_POTFRA': 'TextEdit', 'AREA_M': 'TextEdit', 'IFA_DESCRI': 'TextEdit', 'AREA_M2': 'TextEdit', });
lyr_Tipodecoberturavegetal_39.set('fieldImages', {'FID_LITOLO': 'TextEdit', 'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'AREA_M': 'TextEdit', 'ETIQUETA': 'TextEdit', 'FID_Tipo_d': 'TextEdit', 'ID_1': 'TextEdit', 'AREA_ha_1': 'TextEdit', 'AREA_M_1': 'TextEdit', 'COBERT_BIO': 'TextEdit', 'IFA_DESCRI': 'TextEdit', 'IFA_COBER': 'TextEdit', });
lyr_Zonasdegeoaptitudhidrogeologica_40.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'AREA_M': 'TextEdit', 'ACTI_HIDRO': 'TextEdit', 'IFA_DES_HI': 'TextEdit', });
lyr_Densidaddedrenaje_41.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'fid': 'TextEdit', 'DN': 'TextEdit', 'IFA_DRENAJ': 'TextEdit', 'DESCRIP': 'TextEdit', 'AREA_M2': 'TextEdit', });
lyr_Factordelineacion_42.set('fieldImages', {'Id': '', 'gridcode': '', 'IFA_nom': '', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_SISLOC': '', 'DESCRIP': '', 'AREA_M': 'TextEdit', });
lyr_Factormodelohidrogeologico_43.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'AREA_M': 'TextEdit', 'IFA_HIDROG': 'TextEdit', 'IFA_DESCRI': 'TextEdit', });
lyr_IFAGeoaptitudporfactorlhidrogeologico_44.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_INFILT': 'TextEdit', 'AREA_M': 'TextEdit', 'IFA_LINEAC': 'TextEdit', 'IFA_DRENAJ': 'TextEdit', 'IFA_PERFIL': 'TextEdit', 'SUMA': 'TextEdit', 'IFA_HIDROG': 'TextEdit', 'IFA_DES_HI': 'TextEdit', });
lyr_Indicedelperfilhidrogeologico_45.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_PERFIL': 'TextEdit', 'DESCRIPC': 'TextEdit', 'AREA_M': 'TextEdit', });
lyr_Localizaciondemanantialesypozos_46.set('fieldImages', {'ID': 'TextEdit', 'CAUDAL_ACU': 'TextEdit', 'CAUDAL_TUR': 'TextEdit', 'CAUDAL_RIE': 'TextEdit', 'CAUDAL_IND': 'TextEdit', 'CAUDAL_FUE': 'TextEdit', 'CAUDAL_COM': 'TextEdit', 'CAUDAL_CON': 'TextEdit', 'CAUDAL_AGR': 'TextEdit', 'CAUDAL_A_1': 'TextEdit', 'PROVINCIA': 'TextEdit', 'CANTON': 'TextEdit', 'DISTRITO': 'TextEdit', 'LATITUD_WG': 'TextEdit', 'LONGITUD_W': 'TextEdit', 'LATITUD_CR': 'TextEdit', 'LONGITUD_C': 'TextEdit', 'LATITUD_LA': 'TextEdit', 'LONGITUD_L': 'TextEdit', 'NOMBRE_FUE': 'TextEdit', 'NUMERO_POZ': 'TextEdit', 'NUMERO_TOM': 'TextEdit', 'TIPO_FUENT': 'TextEdit', 'FECHA_VENC': 'TextEdit', 'FECHA_OTOR': 'TextEdit', 'FECHA_APER': 'TextEdit', 'TRAMITE_AC': 'TextEdit', 'ESTADO_EXP': 'TextEdit', 'TIPO_EXPED': 'TextEdit', 'COD_TIPO_E': 'TextEdit', 'ID_EXPEDIE': 'TextEdit', 'RAZON_SOCI': 'TextEdit', 'CEDULA': 'TextEdit', });
lyr_Potencialdeinfiltracionenelterreno_47.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_INFILT': 'TextEdit', 'DESCRIPC': 'TextEdit', 'AREA_M': 'TextEdit', });
lyr_Precipitacionpromedioanual_48.set('fieldImages', {'id': 'TextEdit', 'area': 'TextEdit', 'perimetro': 'TextEdit', 'hectareas': 'TextEdit', 'isoyetas1': 'TextEdit', 'isoyetas': 'TextEdit', 'sq_km': 'TextEdit', 'valor': 'TextEdit', 'isoyetas_c': 'TextEdit', 'ID_2': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_PRECIP': 'TextEdit', 'DESCRIP': 'TextEdit', 'AREA_M': 'TextEdit', });
lyr_Vulnerabilidadacuiferaacontaminacion_49.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'AREA_M': 'TextEdit', 'Gra_Confin': 'TextEdit', 'Lit_Z_N_Sa': 'TextEdit', 'Pro_N_Agua': 'TextEdit', 'Vulnerabil': 'TextEdit', 'Descri_God': 'TextEdit', });
lyr_Categoriasdependientes_50.set('fieldImages', {'PENDIENTE': 'Range', 'AREA_HA': 'TextEdit', 'UNIDA_GEOM': 'TextEdit', 'DISTRITO': 'TextEdit', 'IFA_PENDIE': 'TextEdit', 'DESCRIPCIO': 'TextEdit', });
lyr_Densidaddedrenaje_51.set('fieldImages', {'ID': '', 'CODIGO': '', 'UNIDADES_G': '', 'EDAD': '', 'DESCRIPCIO': '', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'fid': '', 'DN': '', 'IFA_DRENAJ': 'TextEdit', 'DESCRIP': 'TextEdit', 'AREA_M2': 'TextEdit', });
lyr_Geomorfologia_52.set('fieldImages', {'PENDIENTE': 'Range', 'AREA_HA': 'TextEdit', 'UNIDA_GEOM': 'TextEdit', 'DISTRITO': 'TextEdit', 'PORCENTAJE': 'TextEdit', 'AREA_M': 'TextEdit', });
lyr_IFAgeoaptitudporgeodinamicaexterna_53.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_INFILT': '', 'AREA_M': '', 'IFA_LINEAC': '', 'IFA_DRENAJ': 'TextEdit', 'IFA_PERFIL': '', 'SUMA': 'TextEdit', 'IFA_HIDROG': '', 'IFA_DES_HI': '', });
lyr_Importanciaareasdesedimentcion_54.set('fieldImages', {'AREA_HA': 'TextEdit', 'DISTRITO': 'TextEdit', 'IFA_EROSIO': '', 'DESCRIPCIO': 'TextEdit', 'ID': '', 'CODIGO': '', 'UNIDADES_G': '', 'EDAD': '', 'AREA_M': '', });
lyr_Importanciaerosionactiva_55.set('fieldImages', {'AREA_HA': 'TextEdit', 'UNIDA_GEOM': 'TextEdit', 'DISTRITO': 'TextEdit', 'IFA_EROSIO': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'AREA_M2': 'TextEdit', });
lyr_Porosidadypemeabilidadaparente_56.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_POROSI': 'TextEdit', 'DESCRIO': 'TextEdit', 'AREA_M': 'TextEdit', });
lyr_Perfilesgeologicos_57.set('fieldImages', {'id': 'TextEdit', 'Segmento': 'TextEdit', });
lyr_Meteorizaciondematerialgeologico_58.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_METEOR': 'TextEdit', 'DESCRIO': 'TextEdit', 'AREA_M': 'TextEdit', });
lyr_LitologaCapaNoOficialECOPLAN22kv1_59.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'AREA_M': 'TextEdit', 'ETIQUETA': 'TextEdit', });
lyr_IFAGeoaptitudLitopetrofisico_60.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_INFILT': '', 'AREA_M': 'TextEdit', 'IFA_LINEAC': 'TextEdit', 'IFA_DRENAJ': '', 'IFA_PERFIL': '', 'SUMA': 'TextEdit', 'IFA_HIDROG': '', 'IFA_DES_HI': '', });
lyr_Factordelineacion_61.set('fieldImages', {'Id': '', 'gridcode': '', 'IFA_nom': '', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_SISLOC': '', 'DESCRIP': '', 'AREA_M': 'TextEdit', });
lyr_Durezadelmaterialgeologico_62.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_DUREZA': 'TextEdit', 'DESCRIO': 'TextEdit', 'AREA_M': 'TextEdit', });
lyr_Espesordelacapadelsuelo_63.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_ESPESO': 'TextEdit', 'DESCRIO': 'TextEdit', 'AREA_M': 'TextEdit', });
lyr_Contenidoarcilladelsuelo_64.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_ARCILL': 'TextEdit', 'DESCRICIO': 'TextEdit', 'AREA_M': 'TextEdit', });
lyr_Consistenciadelmaterialgeologico_65.set('fieldImages', {'ID': 'TextEdit', 'CODIGO': 'TextEdit', 'UNIDADES_G': 'TextEdit', 'EDAD': 'TextEdit', 'DESCRIPCIO': 'TextEdit', 'DISTRITO': 'TextEdit', 'AREA_HA': 'TextEdit', 'IFA_CONCIS': 'TextEdit', 'DESCRIO': 'TextEdit', 'AREA_M': 'TextEdit', });
lyr_Zonificacion2025Oficial_66.set('fieldImages', {'OBJECTID': 'TextEdit', 'AREA_HA': 'TextEdit', 'TRANSECTO': 'TextEdit', 'ID': 'TextEdit', 'ETIQUETA': 'TextEdit', 'AREA_M': 'TextEdit', 'AREA_KM': 'TextEdit', 'Shape__Are': 'TextEdit', 'Shape__Len': 'TextEdit', 'largo_manz': 'TextEdit', 'ancho_manz': 'TextEdit', 'area_lote_': 'TextEdit', 'frente_lot': 'TextEdit', 'cobertura_': 'TextEdit', 'cobertur_1': 'TextEdit', 'area_verde': 'TextEdit', 'altura_bas': 'TextEdit', 'altura_inc': 'TextEdit', 'altura_max': 'TextEdit', 'retiro_fro': 'TextEdit', 'retiro_lat': 'TextEdit', 'retiro_l_1': 'TextEdit', 'retiro_l_2': 'TextEdit', 'retiro_pos': 'TextEdit', 'retiros_ru': 'TextEdit', 'estacionam': 'TextEdit', 'estacion_1': 'TextEdit', 'estacion_2': 'TextEdit', 'estacion_3': 'TextEdit', 'estacion_4': 'TextEdit', 'adosamient': 'TextEdit', 'retiro_par': 'TextEdit', 'retiro_via': 'TextEdit', });
lyr_CatsaCoyolarAhogados_67.set('fieldImages', {'id': '', 'Nombre': '', 'LongKm': '', });
lyr_CicloviasPOTLiberia2025_68.set('fieldImages', {'id': '', 'LongKm': '', });
lyr_VialidadPOTLiberia2025_69.set('fieldImages', {'OBJECTID': '', 'Id': '', 'Name': '', 'Shape__Len': '', });
lyr_reasdeadministracionespecialCapaNoOficialECOPLAN22kv1_1.set('fieldLabels', {'TIP_OBJETO': 'no label', 'ID': 'no label', 'ÁREA (M)': 'no label', 'ÁREA (HA)': 'no label', });
lyr_reasdedesarrollourbanoCapaNoOficialECOPLAN22kv1_2.set('fieldLabels', {'ID': 'no label', 'AREA_ha': 'no label', 'AREA_M': 'no label', 'USO_ANTROP': 'no label', 'DESARROLLO': 'no label', });
lyr_reasdesarrollodecortoymedianoplazoCapaNoOficialECOPLAN22kv1_3.set('fieldLabels', {'TIPO': 'no label', 'AREA_ha': 'no label', 'DISTRITO': 'no label', 'IFA_USOANT': 'no label', 'IFA_DESCRI': 'no label', 'ID': 'no label', });
lyr_CategoriasdelpaisajeCapaNoOficialECOPLAN22kv1_4.set('fieldLabels', {'FID_Uso_de': 'no label', 'ID': 'no label', 'AREA_ha': 'no label', 'AREA_M': 'no label', 'USO_ANTROP': 'no label', 'FID_cuenca': 'no label', 'CUENCA': 'no label', 'IFA_PAISAJ': 'no label', 'IFA_DESCRI': 'no label', });
lyr_IFAAntropoaptitudaspectosantropicosCapaNoOficialECOPLAN22kv1_5.set('fieldLabels', {'AREA_ha': 'no label', 'AREA_M': 'no label', 'TIPO_USO_A': 'no label', 'IFA_ANTROP': 'no label', 'USO_ANTROP': 'no label', 'CUENCA': 'no label', 'IFA_PAISAJ': 'no label', 'SUMA': 'no label', 'IFA_ANTOPO': 'no label', 'IFA_DESCRI': 'no label', });
lyr_InfraestructuravialCapaNoOficialECOPLAN22kv1_6.set('fieldLabels', {'origen': 'no label', 'codigo': 'no label', 'DESCRIPCIO': 'no label', 'TIPO': 'no label', 'nombre': 'no label', 'num_ruta': 'no label', 'ID': 'no label', 'LONGITUD_m': 'no label', });
lyr_PendientesCapaNoOficialECOPLAN22kv1_7.set('fieldLabels', {'PENDIENTE': 'no label', 'AREA_HA': 'no label', 'DISTRITO': 'no label', 'PENDIENTE_': 'no label', 'DESCRIPCIO': 'no label', });
lyr_SITIOS1_8.set('fieldLabels', {'ID_SITIO': 'no label', 'NOMBRE_SIT': 'no label', 'CLAVE': 'no label', 'HOJA_CARTO': 'no label', 'REGION': 'no label', 'PROVINCIA': 'no label', 'TIPO_PROYE': 'no label', 'TIPO_SITIO': 'no label', 'TEMPORALID': 'no label', 'ID': 'no label', 'DISTRITO': 'no label', 'AP': 'no label', 'IFA_ARQUEO': 'no label', 'IFA_DESCRI': 'no label', 'USO_ANTROP': 'no label', });
lyr_TipodeusoantrpicoCapaNoOficialECOPLAN22kv1_9.set('fieldLabels', {'FID_LITOLO': 'no label', 'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'AREA_M': 'no label', 'ETIQUETA': 'no label', 'FID_Tipo_d': 'no label', 'ID_1': 'no label', 'AREA_ha_1': 'no label', 'AREA_M_1': 'no label', 'COBERT_BIO': 'no label', 'IFA_DESCRI': 'no label', 'IFA_COBER': 'no label', });
lyr_UsodelsueloantropicoCapaNoOficialECOPLAN22kv1_10.set('fieldLabels', {'ID': 'no label', 'AREA_ha': 'no label', 'AREA_M': 'no label', 'USO_ANTROP': 'no label', });
lyr_CategorasdeusodelatierraCapaNoOficialECOPLAN22kv1_11.set('fieldLabels', {'NOMBRE': 'no label', 'SYMBOLO': 'no label', 'CAPACIDAD': 'no label', 'TAXONOMYA': 'no label', 'RELIEVE': 'no label', 'PROFUNDIDA': 'no label', 'ORDENES': 'no label', 'SUBORDEN': 'no label', 'ZONA VIDA': 'no label', 'PENDIENTE': 'no label', 'BOSQUE': 'no label', 'AREA (HA)': 'no label', 'IFA_CATUSO': 'no label', 'ID': 'no label', 'CLASE': 'no label', 'CAP_USO': 'no label', 'IFA_DESCRI': 'no label', 'DISTRITO': 'no label', });
lyr_IFAAspectosedafolgicosCapaNoOficialECOPLAN22kv1_12.set('fieldLabels', {'NOMBRE': 'no label', 'SYMBOLO': 'no label', 'TAXONOMYA': 'no label', 'PROFUNDIDA': 'no label', 'ORDENES': 'no label', 'SUBORDEN': 'no label', 'ZONA VIDA': 'no label', 'PENDIENTE': 'no label', 'BOSQUE': 'no label', 'ID': 'no label', 'DISTRITO': 'no label', 'RELIEVE': 'no label', 'FERTILIDAD': 'no label', 'IFA_POT_AG': 'no label', 'CAPACIDAD': 'no label', 'IFA_CATUSO': 'no label', 'CLASE': 'no label', 'CAP_USO': 'no label', 'SUMA': 'no label', 'IFA_EDAFO': 'no label', 'IFA_EDAF_D': 'no label', 'AREA_M': 'no label', 'AREA_HA': 'no label', });
lyr_PotencialdeusoagrcolaporfertilidadCapaNoOficialECOPLAN22kv1_13.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_INFILT': 'no label', 'DESCRIPC': 'no label', 'AREA_M': 'no label', });
lyr_ZonificacindetiposdesueloCapaOficialECOPLAN22kv1_14.set('fieldLabels', {'NOMBRE': 'no label', 'SYMBOLO': 'no label', 'TAXONOMYA': 'no label', 'PROFUNDIDA': 'no label', 'ORDENES': 'no label', 'SUBORDEN': 'no label', 'AREA (HA)': 'no label', 'ID': 'no label', 'DISTRITO': 'no label', 'AREA_M': 'no label', });
lyr_APCuerposycursosdeaguaCapaNoOficialECOPLAN22kv1_15.set('fieldLabels', {'TIP_OBJETO': 'no label', 'NOMBRE': 'no label', 'TIPO_AP': 'no label', 'AREA_ha': 'no label', 'AREA_M2': 'no label', });
lyr_reasprotegidasCapaNoOficialECOPLAN22kv1_16.set('fieldLabels', {'NOMBRE': 'no label', 'CAT_MANEJ': 'no label', 'nombre_ac': 'no label', 'IFA_CATMAN': 'no label', 'IFA_DESCRI': 'no label', 'AREA_M': 'no label', 'AREA_HA': 'no label', });
lyr_reassujetasPSACapaNoOficialECOPLAN22kv1_17.set('fieldLabels', {'contrato': 'no label', 'actividad': 'no label', 'areapsa': 'no label', 'arbolespsa': 'no label', 'arbpsa': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_BiotopossensiblesCapaNoOficialECOPLAN22kv1_18.set('fieldLabels', {'ID': 'no label', 'AREA_ha': 'no label', 'AREA_M': 'no label', 'COBERT_BIO': 'no label', });
lyr_CorredoresBiolgicosCapaNoOficialECOPLAN22kv1_19.set('fieldLabels', {'AREA_ha': 'no label', 'AREA_M': 'no label', 'USO_ANTROP': 'no label', 'COBERT_BIO': 'no label', 'nombre_cb': 'no label', 'CATEGO_CB': 'no label', 'IFA_CORRED': 'no label', 'IFA_DESCRI': 'no label', });
lyr_IFAAspectosBiolgicosCapaNoOficialECOPLAN22kv1_20.set('fieldLabels', {'AREA_ha': 'no label', 'AREA_M': 'no label', 'USO_ANTROP': 'no label', 'COBERT_BIO': 'no label', 'IFA_COBERT': 'no label', 'NOMBRE': 'no label', 'CAT_MANEJ': 'no label', 'nombre_ac': 'no label', 'IFA_CATMAN': 'no label', 'nombre_cb': 'no label', 'CATEGO_CB': 'no label', 'IFA_CORRED': 'no label', 'SUMA': 'no label', 'IFA_BIOAPT': 'no label', 'IFA_DESCRI': 'no label', });
lyr_TiposdecoberturaCapaNoOficialECOPLAN22kv1_21.set('fieldLabels', {'ID': 'no label', 'AREA_ha': 'no label', 'AREA_M': 'no label', 'USO_ANTROP': 'no label', 'COBERT_BIO': 'no label', 'IFA_COBERT': 'no label', 'IFA_DESCRI': 'no label', });
lyr_ZonasdeVidaCapaOficialCCT22kv1_22.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'AREA_M': 'no label', 'ACTI_HIDRO': 'no label', 'IFA_DES_HI': 'no label', });
lyr_IFAGeoaptitudintegradozonificacion_23.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_INFILT': 'no label', 'AREA_M': 'no label', 'IFA_LINEAC': 'no label', 'IFA_DRENAJ': 'no label', 'IFA_PERFIL': 'no label', 'SUMA': 'no label', 'IFA_HIDROG': 'no label', 'IFA_DES_HI': 'no label', });
lyr_IFAGeoaptitudintegradoCapaNoOficialECOPLAN22kv1_24.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_INFILT': 'no label', 'AREA_M': 'no label', 'IFA_LINEAC': 'no label', 'IFA_DRENAJ': 'no label', 'IFA_PERFIL': 'no label', 'SUMA': 'no label', 'IFA_HIDROG': 'no label', 'IFA_DES_HI': 'no label', });
lyr_Amenazaporinundacion_25.set('fieldLabels', {'IFA_INUNDA': 'no label', 'DESCRIP': 'no label', 'CODIGO_3': 'no label', 'UNIDADES_2': 'no label', 'EDAD_3': 'no label', 'DESCRIPC_2': 'no label', 'DISTRITO_3': 'no label', 'AREA_M': 'no label', 'AREA_HA': 'no label', });
lyr_IFAAmenzasnaturales_26.set('fieldLabels', {'IFA_SISREG': 'no label', 'UNIDADES_G': 'no label', 'DISTRITO': 'no label', 'UNIDADES_1': 'no label', 'DISTRITO_5': 'no label', 'IFA_SISLOC': 'no label', 'IFA_TSUNAM': 'no label', 'ID': 'no label', 'UNIDADES_2': 'no label', 'DISTRITO_4': 'no label', 'IFA_VOLCAN': 'no label', 'IFA_INUNDA': 'no label', 'UNIDADES_3': 'no label', 'DISTRITO_3': 'no label', 'IFA_FRACTU': 'no label', 'UNIDADES_4': 'no label', 'DISTRITO_2': 'no label', 'UNIDADES_5': 'no label', 'IFA_LICUEF': 'no label', 'AREA_M': 'no label', 'SUMA': 'no label', 'IFA_AMENZA': 'no label', 'IFA_DESCRI': 'no label', 'AREA_HA': 'no label', });
lyr_Amenazavolcanica_27.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_VOLCAN': 'no label', 'DESCRIP': 'no label', 'AREA_M2': 'no label', });
lyr_PotencialdeafectaciondeTsunamis_28.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_INFILT': 'no label', 'DESCRIPC': 'no label', 'AREA_M': 'no label', });
lyr_Potencialdefracturadesuperficie_29.set('fieldLabels', {'id': 'no label', 'IFA_FRACTU': 'no label', 'IFA_DESCRI': 'no label', 'ID_2': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'AREA_M': 'no label', 'ETIQUETA': 'no label', });
lyr_Potencialdelicuefacciondelterreno_30.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_LICUEF': 'no label', 'DESCRIP': 'no label', 'AREA_M': 'no label', });
lyr_Potencialdesismicidadlocal_31.set('fieldLabels', {'Id': 'no label', 'gridcode': 'no label', 'IFA_nom': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_SISLOC': 'no label', 'DESCRIP': 'no label', 'AREA_M': 'no label', });
lyr_Direcciondetalud_32.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_TALUD': 'no label', 'DESCRIP': 'no label', 'AREA_M': 'no label', });
lyr_Espesordecapasdelsuelo_33.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_ESPESO': 'no label', 'DESCRIO': 'no label', 'AREA_M': 'no label', });
lyr_Factordesismiscidad_34.set('fieldLabels', {'Id': 'no label', 'gridcode': 'no label', 'IFA_nom': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_SISLOC': 'no label', 'DESCRIP': 'no label', 'AREA_M': 'no label', });
lyr_Importanciadeprocesosdeerosion_35.set('fieldLabels', {'AREA_HA': 'no label', 'DISTRITO': 'no label', 'IFA_EROSIO': 'no label', 'DESCRIPCIO': 'no label', 'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'AREA_M': 'no label', });
lyr_Precipitacionpromediomensual_36.set('fieldLabels', {'id': 'no label', 'area': 'no label', 'perimetro': 'no label', 'hectareas': 'no label', 'isoyetas1': 'no label', 'isoyetas': 'no label', 'sq_km': 'no label', 'valor': 'no label', 'isoyetas_c': 'no label', 'ID_2': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_PRECIP': 'no label', 'DESCRIP': 'no label', 'AREA_M': 'no label', });
lyr_PresenciadefallasDenyeretal_37.set('fieldLabels', {'id': 'no label', 'IFA_FRACTU': 'no label', 'IFA_DESCRI': 'no label', 'ID_2': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'AREA_M': 'no label', 'ETIQUETA': 'no label', });
lyr_Presenciadefallasgeologicas_38.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'CANTÓN': 'no label', 'IFA_POTFRA': 'no label', 'AREA_M': 'no label', 'IFA_DESCRI': 'no label', 'AREA_M2': 'no label', });
lyr_Tipodecoberturavegetal_39.set('fieldLabels', {'FID_LITOLO': 'no label', 'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'AREA_M': 'no label', 'ETIQUETA': 'no label', 'FID_Tipo_d': 'no label', 'ID_1': 'no label', 'AREA_ha_1': 'no label', 'AREA_M_1': 'no label', 'COBERT_BIO': 'no label', 'IFA_DESCRI': 'no label', 'IFA_COBER': 'no label', });
lyr_Zonasdegeoaptitudhidrogeologica_40.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'AREA_M': 'no label', 'ACTI_HIDRO': 'no label', 'IFA_DES_HI': 'no label', });
lyr_Densidaddedrenaje_41.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'fid': 'no label', 'DN': 'no label', 'IFA_DRENAJ': 'no label', 'DESCRIP': 'no label', 'AREA_M2': 'no label', });
lyr_Factordelineacion_42.set('fieldLabels', {'Id': 'no label', 'gridcode': 'no label', 'IFA_nom': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_SISLOC': 'no label', 'DESCRIP': 'no label', 'AREA_M': 'no label', });
lyr_Factormodelohidrogeologico_43.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'AREA_M': 'no label', 'IFA_HIDROG': 'no label', 'IFA_DESCRI': 'no label', });
lyr_IFAGeoaptitudporfactorlhidrogeologico_44.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_INFILT': 'no label', 'AREA_M': 'no label', 'IFA_LINEAC': 'no label', 'IFA_DRENAJ': 'no label', 'IFA_PERFIL': 'no label', 'SUMA': 'no label', 'IFA_HIDROG': 'no label', 'IFA_DES_HI': 'no label', });
lyr_Indicedelperfilhidrogeologico_45.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_PERFIL': 'no label', 'DESCRIPC': 'no label', 'AREA_M': 'no label', });
lyr_Localizaciondemanantialesypozos_46.set('fieldLabels', {'ID': 'no label', 'CAUDAL_ACU': 'no label', 'CAUDAL_TUR': 'no label', 'CAUDAL_RIE': 'no label', 'CAUDAL_IND': 'no label', 'CAUDAL_FUE': 'no label', 'CAUDAL_COM': 'no label', 'CAUDAL_CON': 'no label', 'CAUDAL_AGR': 'no label', 'CAUDAL_A_1': 'no label', 'PROVINCIA': 'no label', 'CANTON': 'no label', 'DISTRITO': 'no label', 'LATITUD_WG': 'no label', 'LONGITUD_W': 'no label', 'LATITUD_CR': 'no label', 'LONGITUD_C': 'no label', 'LATITUD_LA': 'no label', 'LONGITUD_L': 'no label', 'NOMBRE_FUE': 'no label', 'NUMERO_POZ': 'no label', 'NUMERO_TOM': 'no label', 'TIPO_FUENT': 'no label', 'FECHA_VENC': 'no label', 'FECHA_OTOR': 'no label', 'FECHA_APER': 'no label', 'TRAMITE_AC': 'no label', 'ESTADO_EXP': 'no label', 'TIPO_EXPED': 'no label', 'COD_TIPO_E': 'no label', 'ID_EXPEDIE': 'no label', 'RAZON_SOCI': 'no label', 'CEDULA': 'no label', });
lyr_Potencialdeinfiltracionenelterreno_47.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_INFILT': 'no label', 'DESCRIPC': 'no label', 'AREA_M': 'no label', });
lyr_Precipitacionpromedioanual_48.set('fieldLabels', {'id': 'no label', 'area': 'no label', 'perimetro': 'no label', 'hectareas': 'no label', 'isoyetas1': 'no label', 'isoyetas': 'no label', 'sq_km': 'no label', 'valor': 'no label', 'isoyetas_c': 'no label', 'ID_2': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_PRECIP': 'no label', 'DESCRIP': 'no label', 'AREA_M': 'no label', });
lyr_Vulnerabilidadacuiferaacontaminacion_49.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'AREA_M': 'no label', 'Gra_Confin': 'no label', 'Lit_Z_N_Sa': 'no label', 'Pro_N_Agua': 'no label', 'Vulnerabil': 'no label', 'Descri_God': 'no label', });
lyr_Categoriasdependientes_50.set('fieldLabels', {'PENDIENTE': 'no label', 'AREA_HA': 'no label', 'UNIDA_GEOM': 'no label', 'DISTRITO': 'no label', 'IFA_PENDIE': 'no label', 'DESCRIPCIO': 'no label', });
lyr_Densidaddedrenaje_51.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'fid': 'no label', 'DN': 'no label', 'IFA_DRENAJ': 'no label', 'DESCRIP': 'no label', 'AREA_M2': 'no label', });
lyr_Geomorfologia_52.set('fieldLabels', {'PENDIENTE': 'no label', 'AREA_HA': 'no label', 'UNIDA_GEOM': 'no label', 'DISTRITO': 'no label', 'PORCENTAJE': 'no label', 'AREA_M': 'no label', });
lyr_IFAgeoaptitudporgeodinamicaexterna_53.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_INFILT': 'no label', 'AREA_M': 'no label', 'IFA_LINEAC': 'no label', 'IFA_DRENAJ': 'no label', 'IFA_PERFIL': 'no label', 'SUMA': 'no label', 'IFA_HIDROG': 'no label', 'IFA_DES_HI': 'no label', });
lyr_Importanciaareasdesedimentcion_54.set('fieldLabels', {'AREA_HA': 'no label', 'DISTRITO': 'no label', 'IFA_EROSIO': 'no label', 'DESCRIPCIO': 'no label', 'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'AREA_M': 'no label', });
lyr_Importanciaerosionactiva_55.set('fieldLabels', {'AREA_HA': 'no label', 'UNIDA_GEOM': 'no label', 'DISTRITO': 'no label', 'IFA_EROSIO': 'no label', 'DESCRIPCIO': 'no label', 'AREA_M2': 'no label', });
lyr_Porosidadypemeabilidadaparente_56.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_POROSI': 'no label', 'DESCRIO': 'no label', 'AREA_M': 'no label', });
lyr_Perfilesgeologicos_57.set('fieldLabels', {'id': 'no label', 'Segmento': 'no label', });
lyr_Meteorizaciondematerialgeologico_58.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_METEOR': 'no label', 'DESCRIO': 'no label', 'AREA_M': 'no label', });
lyr_LitologaCapaNoOficialECOPLAN22kv1_59.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'AREA_M': 'no label', 'ETIQUETA': 'no label', });
lyr_IFAGeoaptitudLitopetrofisico_60.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_INFILT': 'no label', 'AREA_M': 'no label', 'IFA_LINEAC': 'no label', 'IFA_DRENAJ': 'no label', 'IFA_PERFIL': 'no label', 'SUMA': 'no label', 'IFA_HIDROG': 'no label', 'IFA_DES_HI': 'no label', });
lyr_Factordelineacion_61.set('fieldLabels', {'Id': 'no label', 'gridcode': 'no label', 'IFA_nom': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_SISLOC': 'no label', 'DESCRIP': 'no label', 'AREA_M': 'no label', });
lyr_Durezadelmaterialgeologico_62.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_DUREZA': 'no label', 'DESCRIO': 'no label', 'AREA_M': 'no label', });
lyr_Espesordelacapadelsuelo_63.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_ESPESO': 'no label', 'DESCRIO': 'no label', 'AREA_M': 'no label', });
lyr_Contenidoarcilladelsuelo_64.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_ARCILL': 'no label', 'DESCRICIO': 'no label', 'AREA_M': 'no label', });
lyr_Consistenciadelmaterialgeologico_65.set('fieldLabels', {'ID': 'no label', 'CODIGO': 'no label', 'UNIDADES_G': 'no label', 'EDAD': 'no label', 'DESCRIPCIO': 'no label', 'DISTRITO': 'no label', 'AREA_HA': 'no label', 'IFA_CONCIS': 'no label', 'DESCRIO': 'no label', 'AREA_M': 'no label', });
lyr_Zonificacion2025Oficial_66.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'AREA_HA': 'inline label - always visible', 'TRANSECTO': 'inline label - always visible', 'ID': 'inline label - always visible', 'ETIQUETA': 'inline label - always visible', 'AREA_M': 'inline label - always visible', 'AREA_KM': 'inline label - always visible', 'Shape__Are': 'inline label - always visible', 'Shape__Len': 'inline label - always visible', 'largo_manz': 'inline label - always visible', 'ancho_manz': 'inline label - always visible', 'area_lote_': 'inline label - always visible', 'frente_lot': 'inline label - always visible', 'cobertura_': 'inline label - always visible', 'cobertur_1': 'inline label - always visible', 'area_verde': 'inline label - always visible', 'altura_bas': 'inline label - always visible', 'altura_inc': 'inline label - always visible', 'altura_max': 'inline label - always visible', 'retiro_fro': 'inline label - always visible', 'retiro_lat': 'inline label - always visible', 'retiro_l_1': 'inline label - always visible', 'retiro_l_2': 'inline label - always visible', 'retiro_pos': 'inline label - always visible', 'retiros_ru': 'inline label - always visible', 'estacionam': 'inline label - always visible', 'estacion_1': 'inline label - always visible', 'estacion_2': 'inline label - always visible', 'estacion_3': 'inline label - always visible', 'estacion_4': 'inline label - always visible', 'adosamient': 'inline label - always visible', 'retiro_par': 'inline label - always visible', 'retiro_via': 'inline label - always visible', });
lyr_CatsaCoyolarAhogados_67.set('fieldLabels', {'id': 'no label', 'Nombre': 'no label', 'LongKm': 'no label', });
lyr_CicloviasPOTLiberia2025_68.set('fieldLabels', {'id': 'no label', 'LongKm': 'no label', });
lyr_VialidadPOTLiberia2025_69.set('fieldLabels', {'OBJECTID': 'no label', 'Id': 'no label', 'Name': 'no label', 'Shape__Len': 'no label', });
lyr_VialidadPOTLiberia2025_69.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});