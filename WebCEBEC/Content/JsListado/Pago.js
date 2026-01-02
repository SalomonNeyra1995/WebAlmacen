

var FechaInicio = 0;
var FechaFin = 0;
var rowsTotales = 0;
var iBusqueda = 0;

var oConfiguracionActual = {
    dateFormat: 'dd/mm/yy',
    monthNamesShort: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Setiembre", "Octubre", "Noviembre", "Diciembre"],
    changeMonth: true,
    changeYear: true,
    constrainInput: true
}


$(document).ready(function () {

    $(function () {
        $("#txtFechaInicio").datepicker(oConfiguracionActual);
        $("#txtFechaFin").datepicker(oConfiguracionActual);
    });

})

function fn_Limpiar() {
    location.reload();
}

function fn_Exportar() {

    var sMsj = " reporte gráfico";

    var bExito = true;
    var iTipoResultado = 1;

    if (iBusqueda === 0) {
        fn_util_alert("", "No puede exportar sin realizar alguna búsqueda.", "W");
        bExito = false;

    } else if (rowsTotales.length === 0) {
        fn_util_alert("", "No puede exportar porque la búsqueda no dio resultados.", "W");
        bExito = false;
    }


    if (bExito) {
        fn_util_bloquearPantalla("Descargando Reporte Excel...");
      
        fn_util_AjaxWM(
            VG_RUTA_SERVIDOR + 'Home/Exportar',
            { /* Aquí van los parámetros que necesitas enviar al servidor, si los hay */ },
            function (result) {
                // La función de éxito se llama cuando la llamada Ajax es exitosa.
                if (iTipoResultado === 1) {
                    window.location = VG_RUTA_SERVIDOR + 'Home/DownloadPagos?piFlag=' + 1;
                } else if (iTipoResultado === 2) {
                    $("#spMensajeAlerta").html("No hay datos para exportar.");
                    $("#mdlAlerta").dialog({
                        modal: true,
                        draggable: false,
                        resizable: false,
                        closeOnEscape: false,
                        buttons: {
                            "Ok": function () {
                                $(this).dialog("close");
                            }
                        }
                    });
                }
                fn_util_desbloquearPantalla();
            },
            function () {
                // La función de error se llama cuando la llamada Ajax falla.
                fn_util_desbloquearPantalla();
                fn_util_alert("", "Ocurrió un problema al descargar el" + sMsj + ", vuélvalo a intentar o comuníquese con su administrador.", "E", 10);
            }
        );
    }
}


var oTable; // Variable para almacenar la instancia del objeto DataTable

function fn_Buscar(idCuadro) {

    var idCuadro = '1';

    var FechaInicio = $("#txtFechaInicio").val();
    var FechaFin = $("#txtFechaFin").val();


    if (!FechaInicio & !FechaFin) {
        // Crear una nueva fila con el mensaje de error
        fn_util_alert("", sNombreUsuario + ", la fecha de Inicial y Final son requerida", "W");
        $('#tblReportePagos tbody').html(mensajeError); // Agregar la fila al cuerpo de la tabla
        return;
    }


    if (!FechaInicio) {
        // Crear una nueva fila con el mensaje de error
        fn_util_alert("", sNombreUsuario + ", la fecha de inicio es requerida", "W");
        $('#tblReportePagos tbody').html(mensajeError); // Agregar la fila al cuerpo de la tabla
        return;
    }
    if (!FechaFin) {
        // Crear una nueva fila con el mensaje de error
        fn_util_alert("", sNombreUsuario + ", la fecha de Fin es requerida", "W");
        $('#tblReportePagos tbody').html(mensajeError); // Agregar la fila al cuerpo de la tabla
        return;
    }

    // Mostrar mensaje de "Descargando Excel..."
    fn_util_bloquearPantalla("Cargando Lista Reporte...");

    var oTable;

    if ($.fn.DataTable.isDataTable('#tblReportePagos')) {
        // Si la tabla ya existe, obtener la instancia del objeto DataTable
        oTable = $('#tblReportePagos').dataTable();
    } else {
        // Si la tabla no existe, crearla
        oTable = $('#tblReportePagos').dataTable({
            // DataTable configurations...
            "bServerSide": false,
            "sAjaxSource": VG_RUTA_SERVIDOR + "Home/ListarPago",
            "bProcessing": false,
            "sPaginationType": "full_numbers",
            "bFilter": false,
            "bSort": false,
            "bLengthChange": false,
            "bPaginate": false,
            "bInfo": false,

            "aoColumns": [
                { "data": "NRO_LINEA", "sClass": "center" }, // Show the value of NRO_LINEA in the first column
                { "data": "sDOI", "sClass": "center" },
                { "data": "vNombreCliente", "sClass": "center" },
                { "data": "vMoneda", "sClass": "center" },
                { "data": "sMoneda", "sClass": "center" },
                { "data": "Monto", "sClass": "center" },
                { "data": "dFecha_Ingreso", "sClass": "center" },
                { "data": "vAsiento_Contable", "sClass": "center" },
                { "data": "vNroTicket", "sClass": "center" },
                { "data": "sNumero_Credito", "sClass": "center" },
                { "data": "sRubro_Cuenta", "sClass": "center" },

            ],

            "fnServerData": function (sSource, aoData, fnCallback, oSettings) {
                var sParams = { "idCuadro": 1, "iiActivo": 1, "FechaInicio": FechaInicio, "FechaFin": FechaFin };
                /* rowsTotales = result.aaData; */
                //Llamada JQuery-JSON
                oSettings.jqXHR = fn_util_AjaxWM_Obj(sSource, sParams, function (result) {
                    fnCallback(result);
                    iBusqueda = 1;
                    rowsTotales = result.aaData;
                    fn_util_desbloquearPantalla();
                    // Ocultar mensaje de "Descargando Excel..." cuando se complete la carga de la tabla

                }, function (error) {
                    fn_util_desbloquearPantalla();
                    fn_util_alert("", sNombreUsuario + ", ocurrió un inconveniente al listar las tablas, vuélvalo a intentar o comuníquese con su administrador.", "E");
                });
            }
        });
    }

    // Resto del código...
}





    // Resto del código...


//function fn_Buscar4(idCuadro) {
//    debugger;
//    var idCuadro = '1';

//    var FechaInicio = new Date($("#txtFechaInicio").val()).toLocaleDateString('es-ES');
//    var FechaFin = new Date($("#txtFechaFin").val()).toLocaleDateString('es-ES');

//    if (!$.fn.DataTable.isDataTable('#tblReportePagos')) {
//        var oTable = $('#tblReportePagos').dataTable({
//            // DataTable configurations...
//            "bServerSide": false,
//            "sAjaxSource": VG_RUTA_SERVIDOR + "Reportes/ListarPago",
//            "bProcessing": false,
//            "sPaginationType": "full_numbers",
//            "bFilter": false,
//            "bSort": false,
//            "bLengthChange": false,
//            "bPaginate": false,
//            "bInfo": false,
//            "aoColumns": [
//                { "mData": "NRO_LINEA", "sClass": "center" }, // Show the value of NRO_LINEA in the first column
//                { "data": "sDOI", "sClass": "center" },
//                { "data": "vNombreCliente", "sClass": "center" },
//                { "data": "vMoneda", "sClass": "center" },
//                { "data": "sMoneda", "sClass": "center" },
//                { "data": "Monto", "sClass": "center" },
//                { "data": "dFecha_Ingreso", "sClass": "center" },
//                { "data": "vAsiento_Contable", "sClass": "center" },
//                { "data": "vNroTicket", "sClass": "center" },
//                { "data": "sNumero_Credito", "sClass": "center" },
//                { "data": "sRubro_Cuenta", "sClass": "center" },
//            ],
//            "fnServerData": function (sSource, aoData, fnCallback, oSettings) {
//                var sParams = { "idCuadro": 1, "iiActivo": 1, "FechaInicio": FechaInicio, "FechaFin": FechaFin };
//                //Llamada JQuery-JSON
//                oSettings.jqXHR = fn_util_AjaxWM_Obj(sSource, sParams, function (result) {
//                    debugger;
//                    fnCallback(result);
//                }, function (error) {
//                    fn_util_desbloquearPantalla();
//                    fn_util_alert("", sNombreUsuario + ", ocurrió un inconveniente al listar las tablas, vuélvalo a intentar o comuníquese con su administrador.", "E");
//                });
//            }
//        });
//    }

//    // Resto del código...
//}


//function fn_Buscar3(idCuadro) {
//    debugger;
//    var idCuadro = '1';

//    var FechaInicio = new Date($("#txtFechaInicio").val()).toLocaleDateString('es-ES');
//    var FechaFin = new Date($("#txtFechaFin").val()).toLocaleDateString('es-ES');

//    //var FechaInicio = $("#txtFechaInicio").val().split("/").reverse().join("");
//    //var FechaFin = $("#txtFechaFin").val().split("/").reverse().join("");

//    if (!$.fn.DataTable.isDataTable('#tblReportePagos')) {
//        var oTable = $('#tblReportePagos').dataTable({
//            // DataTable configurations...
//            "bServerSide": false,
//            "sAjaxSource": VG_RUTA_SERVIDOR + "Reportes/ListarPago",

//            "bProcessing": false,
//            "sPaginationType": "full_numbers",
//            "bFilter": false,
//            "bSort": false,
//            "bLengthChange": false,
//            "bPaginate": false,
//            "bInfo": false,
//            "aoColumns": [


//                { "data": "NRO_LINEA", "sClass": "center" },
//                { "data": "sDOI", "sClass": "center" },
//                { "data": "vNombreCliente", "sClass": "center" },
//                { "data": "vMoneda", "sClass": "center" },
//                { "data": "sMoneda", "sClass": "center" },
//                { "data": "Monto", "sClass": "center" },
//                { "data": "dFecha_Ingreso", "sClass": "center" },
//                { "data": "vAsiento_Contable", "sClass": "center" },
//                { "data": "vNroTicket", "sClass": "center" },
//                { "data": "sNumero_Credito", "sClass": "center" },
//                { "data": "sRubro_Cuenta", "sClass": "center" },
//            ],
//            "fnServerData": function (sSource, aoData, fnCallback, oSettings) {
//                var sParams = { "idCuadro": 1, "iiActivo": 1, "FechaInicio":FechaInicio, "FechaFin": FechaFin };
//                //Llamada JQuery-JSON
//                oSettings.jqXHR = fn_util_AjaxWM_Obj(sSource, sParams, function (result) {
//                    debugger;
//                    fnCallback(result);
//                }, function (error) {
//                    fn_util_desbloquearPantalla();
//                    fn_util_alert("", sNombreUsuario + ", ocurrió un inconveniente al listar las tablas, vuélvalo a intentar o comuníquese con su administrador.", "E");
//                });
//            },
//            "aoColumnDefs": [
//                {
//                    "mRender": function (data, type, row) {
//                        // Get the index of the row in the dataset
//                        var rowIndex = oTable.fnGetData().indexOf(row) -1;
//                        return rowIndex;
//                    },
//                    "sWidth": "50px",
//                    "sClass": "center",
//                    "bSort": false,
//                    "aTargets": [0] // Render the enumerative value in the first column
//                }
//            ]
//        });
//    }

//    // Rest of your code for fn_Buscar function...
//    // ...
//}




//function fn_Buscar2(idCuadro) {
//    var idCuadro = '1';

//    debugger;

//    var oTable = $('#tblReportePagos').dataTable({
//        "bServerSide": false,
//        "sAjaxSource": VG_RUTA_SERVIDOR + "Reportes/ListarPago",
//        "bProcessing": false,
//        "sPaginationType": "full_numbers",
//        "bFilter": false,
//        "bSort": false,
//        "bLengthChange": false,
//        "bPaginate": false,
//        "bInfo": false,
//        //"aoColumns": [

//        //    {},

//        //    /*{ "sName": "sFecha_Proceso", "mDataProp": "sFecha_Proceso", "sClass": "center", },*/
//        //    { "sName": "sFecha_Proceso", "mDataProp": "sFecha_Proceso", "sClass": "center", },
//        //    { "sName": "sNumero_Credito", "mDataProp": "sNumero_Credito", "sClass": "center", },
//        //    { "sName": "sDOI", "mDataProp": "sDOI", "sClass": "center", },
//        //    { "sName": "sMoneda", "mDataProp": "sMoneda", "sClass": "center", },
//        //    { "sName": "dMonto_Aplicar", "mDataProp": "dMonto_Aplicar", "sClass": "center", },
//        //    { "sName": "sRubro_Cuenta", "mDataProp": "sRubro_Cuenta", "sClass": "center", },
//        //    { "sName": "sTipo_Movimiento", "mDataProp": "sTipo_Movimiento", "sClass": "center", },
//        //],

//        "aoColumns": [

//            { "data": "sDOI", "sClass": "center" },   // Change "Column1" to the actual property key in your data
//            { "data": "sFecha_Proceso", "sClass": "center" },
//            { "data": "sNumero_Credito", "sClass": "center" },
//            { "data": "sDOI", "sClass": "center" },
//            { "data": "sMoneda", "sClass": "center" },
//            { "data": "dMonto_Aplicar", "sClass": "center" },
//            { "data": "sRubro_Cuenta", "sClass": "center" },
//            { "data": "sTipo_Movimiento", "sClass": "center" }
//        ],

//        "fnServerData": function (sSource, aoData, fnCallback, oSettings) {
//            var sParams = { "idCuadro": 1, "iiActivo": 1 };

//            //Llamada JQuery-JSON
//            oSettings.jqXHR = fn_util_AjaxWM_Obj(sSource, sParams, function (result) {
//                debugger;
//                fnCallback(result);
//            }, function (error) {
//                fn_util_desbloquearPantalla();
//                fn_util_alert("", sNombreUsuario + ", ocurrió un inconveniente al listar las tablas, vuélvalo a intentar o comuníquese con su administrador.", "E");
//            });
//        },
//        "aoColumnDefs":
//            [
//                {
//                    "mRender": function (data, type, row) {
//                        var rowIndex = oTable.fnGetData().length - 1;

//                        var x = row.sDOI;
//                        var strHtml = x;
//                        return strHtml;
//                    },
//                    "sWidth": "50px",
//                    "sClass": "center",
//                    "bSort": false,
//                    "aTargets": [0]
//                }
//            ]
//    });

//}


//function fn_Buscar1() {

//    var exito = true;
//    debugger;

//    if (exito) {
//       /* fn_util_bloquearPantalla("Construyendo Gráfico");*/
//        fn_util_AjaxWM(
//            VG_RUTA_SERVIDOR + 'Reportes/ListarPago',
//           /* ["psiCodigoEstado", psiCodigoEstado, "piRegion", piRegion, "piAgencia", piAgencia],*/
//            function (data) {

//                $("#tblReportePagos tbody").empty();

//                if (data.iResultado == 1) {

//                    $.each(data.loTotales, function (i, oTotal) {
//                        rowsTotales = i;
//                        sHTML = "<tr><td>" + oTotal.sFecha_Proceso + "</td><td>" + oTotal.sNumero_Credito + "</td><td>" +
//                            oTotal.sDOI + "</td><td>" + oTotal.sMoneda + "</td><td>" +                    
//                            oTotal.dMonto_Aplicar + "</td><td>" + oTotal.sRubro_Cuenta + "</td><td>" +
//                            oTotal.sTipo_Movimiento +  "</td></tr>"

//                        $('#tblReportePagos > tbody:last-child').append(sHTML);

//                    });

//                    var espacio = " ";
//                    var dEspacio = "  ";

//                    $('#tblReportePagos').margetable({
//                        type: 2,
//                        colindex: [0, 1, 2]
//                    });

//                }

//                else {
//                    iBusqueda = 0;
//                    $("#tblTotales tbody").html("<tr><td colspan='10'><small>No existen registros para mostrar.</small></td></tr>");
//                }

//                iBusqueda = 1;
//                fn_util_desbloquearPantalla();

//            },
//            function (data) {
//                iBusqueda = 0;
//                $("#tblTotales tbody").html("<tr><td colspan='10'><small>No existen registros para mostrar.</small></td></tr>");

//                fn_util_desbloquearPantalla();
//                fn_util_alert("", "Ocurrió un problema al obtener los datos, vuélvalo a intentar o comuníquese con su administrador", "E", 10);
//            }
//        );
//    }
//}


function fn_GenerarReporte() {

    $("#chart").empty();

    if (!fn_ValidarFecha())
        return false;



    fn_util_bloquearPantalla('Cargando');
    /*google.load('visualization', '1.0', {
        'packages': ['corechart'],
        'callback': drawChart
    });*/
    drawChart();
}

function drawChart() {

    var $FechaInicio = $("#txtFechaInicio").val();
    var $sFeChaFin = $("#txtFechaFin").val();


    var oParams = { 'sFechaIni': $FechaInicio, 'sFechaFin': $sFeChaFin };


    fn_util_AjaxWM_Obj(VG_RUTA_SERVIDOR + "Reportes/ReporteAprobadosRechazados", oParams, function (result) {

        var sMensaje = "";
        if (result.iTotal > 0) {
            sMensaje = "El reporte se fue generado puede descargarlo desde [EXPORTAR RESULTADO]";

            $("#btnResumen").show();
        } else {
            $("#btnResumen").hide();
            sMensaje = "No existen resultados para exportar!";
        }

        $("#spHistoria").html(sMensaje);



        fn_util_desbloquearPantalla();

    }, function (data) {

        fn_util_desbloquearPantalla();
        fn_util_alert("", sNombreUsuario + ", ocurrió un inconveniente al registrar los productos, vuélvalo a intentar o comuníquese con su administrador.", "E");
    });


}

function fn_DecargarExcel() {
    if (iResultado != 0) {
        window.location = VG_RUTA_SERVIDOR + 'Reportes/Download';
    } else {
        fn_util_alert("", sNombreUsuario + ", No Existen registros para exportar.", "W");
    }

}

function fn_ValidarFecha() {

    var isOk = true;
    var $FechaInicio = $("#txtFechaInicio").val();
    var $sFeChaFin = $("#txtFechaFin").val();


    if ($FechaInicio == "") {
        isOk = false;
        fn_util_desbloquearPantalla();
        fn_util_alert("", sNombreUsuario + ",La Fecha de Inicio es requerida.", "W", 0);
        $("#txtFechaInicio").focus();
        return false;
    }
    if ($sFeChaFin == "") {
        isOk = false;
        fn_util_desbloquearPantalla();
        fn_util_alert("", sNombreUsuario + ",La Fecha final es requerida.", "W", 0);
        $("#txtFechaFin").focus();
        return false;
    }

    return isOk;
}

function fn_Limpiar() {
    fn_util_bloquearPantalla('Cargando');
    location.reload();
}
