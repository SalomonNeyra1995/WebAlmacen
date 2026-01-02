
var ID
 


$(document).ready(function () {
    var objArchivo = []
 
    //E = Advertencia
    //S = Susscefull
    //W = peligro
    //TipoUsuario();
    fn_InicializaCampos(); 
    /*   $("#dialog-box").dialog();*/
    function mostrarAlertaStockBajo(nombreProducto, stock) {
        const mensaje = `El producto <strong>${nombreProducto}</strong> tiene solo <strong>${stock}</strong> unidades en stock.`;
        document.getElementById("mensajeStockBajo").innerHTML = mensaje;
        document.getElementById("modalStockBajo").style.display = "block";
    }

});
 

function fn_InicializaCampos() {
    fn_cargarDatosProductosAhorro('1');
}

 

//function fn_cargarDatosProductosAhorro(idCuadro) {
//   // var VG_RUTA_SERVIDOR = '';
//    var idCuadro = '1';
//    var oTable = $('#tbl_MantenimientoUsuario').DataTable({
//        "bServerSide": false,
//        "sAjaxSource": VG_RUTA_SERVIDOR + 'Home/MantenimientoUsuario', // URL de tu método en el controlador
//        "bProcessing": false,
//        "sPaginationType": "full_numbers",
//        "bFilter": true,
//        "bSort": true,
//        "bLengthChange": true,
//        "bPaginate": true,
//        "bInfo": true,
//        "columns": [
//            { "data": "IdProducto", "className": "center" },
//            { "data": "Nombres", "className": "center" },
//            { "data": "EstadoStock", "className": "center" },
//            { "data": "PrecioCompra", "className": "center" },
//            { "data": "PrecioVenta", "className": "center" },
//            { "data": "Categoria", "className": "center" },
//            { "data": "CategoriaDescripcion", "className": "center" },
//            { "data": "TipoProducto", "className": "center" }
//        ],
//        "fnServerData": function (sSource, aoData, fnCallback, oSettings) {
//            var sParams = { "iDato": idCuadro, "date": 1 }; // Parámetros para enviar al controlador

//            // Llamada JQuery-JSON
//            oSettings.jqXHR = $.ajax({
//                type: "POST", // Método POST para enviar datos
//                url: sSource, // URL del método en el controlador
//                data: sParams, // Parámetros a enviar
//                dataType: "json", // Tipo de datos esperados de la respuesta
//                success: function (result) {
//                    fnCallback(result); // Pasa el resultado al DataTable para que lo renderice
//                },
//                error: function (error) {
//                    console.error("Error al cargar los datos: ", error);
//                    fn_util_desbloquearPantalla(); // Función para desbloquear la pantalla en caso de error (si la tienes implementada)
//                }
//            });
//        },
//        "aoColumnDefs": [
//            {
//                "mRender": function (data, type, row) {
//                    var sOnclick = "javascript: fn_VerPerfilesREF('" + row.sNombreAutonomia + "'," + row.iIdAutonomia + ");";
//                    return '<a class="btn_personas" onclick="' + sOnclick + '" title="Ver Perfiles" />';
//                },
//                "bSort": false,
//                "sClass": "center",
//                "aTargets": [8]
//            },
//            {
//                "mRender": function (data, type, row) {
//                    var sOnclick = "javascript:fn_EventoModificarUsuario(" + row.IdUsuario + ");"
//                    return '<a class="btn_edit" onclick="' + sOnclick + '" title="Modificar" />';
//                },
//                "bSort": false,
//                "sClass": "center",
//                "width": "5px",
//                "aTargets": [9]
//            },
//            {
//                "mRender": function (data, type, row) {
//                    var sOnclick = "javascript: fn_EventoEliminarUsuario(" + row.IdUsuario + ");"
//                    return '<a class="btn_delete" onclick="' + sOnclick + '" title="Eliminar" />';
//                },
//                "bSort": false,
//                "sClass": "center",
//                "aTargets": [10]
//            }
//        ]
//    });
//}


function fn_cargarDatosProductosAhorro(idCuadro) {
    idCuadro = '1';
    if ($.fn.DataTable.isDataTable('#tbl_MantenimientoUsuario')) {
        $('#tbl_MantenimientoUsuario').DataTable().destroy();
    }
    var oTable = $('#tbl_MantenimientoUsuario').DataTable({
        "bServerSide": false,
        "sAjaxSource": VG_RUTA_SERVIDOR + 'Home/MantenimientoUsuario',
        "bProcessing": false,
        "sPaginationType": "full_numbers",
        "bFilter": true,
        "bSort": true,
        "bLengthChange": true,
        "bPaginate": true,
        "bInfo": true,
        "columns": [
            { "data": "IdProducto", "className": "center" },
            { "data": "Nombres", "className": "center" },
            { "data": "Stock", "className": "center" },
            { "data": "EstadoStock", "className": "center" },
            { "data": "PrecioCompra", "className": "center" },
            { "data": "PrecioVenta", "className": "center" },
            { "data": "Categoria", "className": "center" },
            { "data": "TipoProducto", "className": "center" }
        ],
        "fnServerData": function (sSource, aoData, fnCallback, oSettings) {
            var sParams = { "iDato": idCuadro, "date": 1 };

            oSettings.jqXHR = $.ajax({
                type: "POST",
                url: sSource,
                data: sParams,
                dataType: "json",
                success: function (result) {
                    console.log("📦 Datos completos recibidos del servidor:", result);

                    const productosBajoStock = [];

                    if (result && result.aaData) {
                        result.aaData.forEach(function (item, index) {
                            const stock = parseInt(item.Stock);
                            console.log(`🔍 [${index + 1}] ${item.Nombres} - Stock: ${stock}`);

                            if (!isNaN(stock) && stock <= 3) {
                                productosBajoStock.push({ nombre: item.Nombres, stock });
                            }
                        });
                    }

                    if (productosBajoStock.length > 0) {
                        mostrarAlertaStockBajoMultiple(productosBajoStock);
                    }

                    fnCallback(result);
                },
                error: function (error) {
                    console.error("❌ Error al cargar los datos: ", error);
                    fn_util_desbloquearPantalla();
                }
            });
        },
        "aoColumnDefs": [
            {
                "mRender": function (data, type, row) {
                    var sOnclick = "javascript: fn_VerPerfilesREF('" + row.sNombreAutonomia + "'," + row.iIdAutonomia + ");";
                    return '<a class="btn_personas" onclick="' + sOnclick + '" title="Ver Perfiles" />';
                },
                "bSort": false,
                "sClass": "center",
                "aTargets": [8]
            },
            {
                "mRender": function (data, type, row) {
                    var sOnclick = "javascript:fn_EventoModificarUsuario(" + row.IdProducto + ");"
                    return '<a class="btn_edit" onclick="' + sOnclick + '" title="Modificar" />';
                },
                "bSort": false,
                "sClass": "center",
                "aTargets": [9]
            },
            {
                "mRender": function (data, type, row) {
                    var sOnclick = "javascript: fn_EventoEliminarProducto(" + row.IdProducto + ");"
                    return '<a class="btn_delete" onclick="' + sOnclick + '" title="Eliminar" />';
                },
                "bSort": false,
                "sClass": "center",
                "aTargets": [10]
            }
        ]
    });

    $('#tbl_MantenimientoUsuario').on('xhr.dt', function (e, settings, json, xhr) {
        console.log("📥 Datos recibidos en DataTable:", json);
        if (json && json.aaData) {
            json.aaData.forEach(function (item, index) {
                console.log(`🧾 Fila ${index + 1}:`, item);
            });
        }
    });
}

// ✅ Función para mostrar modal personalizado
function mostrarAlertaStockBajoMultiple(productos) {
    let mensaje = "<ul style='text-align:left;'>";
    productos.forEach(p => {
        mensaje += `<li><strong>${p.nombre}</strong>: ${p.stock} unidades</li>`;
    });
    mensaje += "</ul>";

    document.getElementById("mensajeModalStock").innerHTML = mensaje;
    document.getElementById("miModalStock").style.display = "block";
}

function cerrarModalStock() {
    document.getElementById("miModalStock").style.display = "none";
}

  


/*-------------------no-------------------*/
function backfn_EventoModificarUsuario(IdProducto) {
   // fn_util_AjaxTypeHTML(VG_RUTA_SERVIDOR + 'Home/NuevoUsuario', [], function (data) {
    debugger;
    var sParams = [
        "idProducto", idProducto,
    ];
     
    fn_util_AjaxTypeHTML(VG_RUTA_SERVIDOR + 'Home/Obtener_Producto', sParams, function (data) {

        fn_util_desbloquearPantalla();


        var title = "Modificar Datos Producto";
        var botones = {
            "Grabar": function () {
                var btnGrabar = $(".ui-dialog").contents().find("input[id='btnGrabar']");
                btnGrabar.click();

                var poAutonomia = {};
                poAutonomia.idProducto = $("#txtProducto").val();
                poAutonomia.NombreProducto = $("#txtNombreProducto").val();
                poAutonomia.Stock = $("#txtStock").val();
                poAutonomia.EstadoStock = $("#txEstadoStock").val();
                poAutonomia.PrecioCompra = $("#txtPrecioCompra").val();
                poAutonomia.PrecioVenta = $("#txtsPrecioVenta").val();
                poAutonomia.Categoria = $("#txtsCategoria").val();
                poAutonomia.ategoriaDescripcion = $("#txtCategoriaDescripcion").val();
                poAutonomia.TipoProducto = $("#txtsTipoProducto").val();


               


                if (poAutonomia.sNombres == 0) {
                    fn_util_alert("", sNombreUsuario + ", Se debe seleccionar el Nombre", "W");
                    return false;
                }

                if (poAutonomia.sCorreo == 0) {
                    fn_util_alert("", sNombreUsuario + ", Se debe seleccionar el Estado de la Correo", "W");
                    return false;
                }

                var sParam = { "poAutonomia": poAutonomia };
                /*Mesaje de confirmación*/

                $('<div id="divDialog"></div>').appendTo('body').html('<br/><br/><div>¿ ' + sNombreUsuario + ', Desea Guardar los cambios ?</div>').dialog({
                    modal: true, title: 'Confirmación', zIndex: 1000, autoOpen: true,
                    width: 'auto', resizable: false,
                    buttons: {
                        Si: function () {

                            $(this).dialog("close");
                            /***************************************************************/
                            fn_util_bloquearPantalla("ModificandoUsuario");

                            debugger;
                            fn_util_AjaxWM_Obj(VG_RUTA_SERVIDOR + 'Home/GuardarProducto', sParam, function (result) {
                                var iResultado = result.iResultado;
                                fn_util_desbloquearPantalla();

                                if (iResultado == 1) {
                                    fn_util_bloquearPantalla();

                                    TipoBusquedaTabla = 1;

                                    var oTable = $('#tbl_MantenimientoUsuario').DataTable();
                                    oTable.ajax.reload();

                                    $("#dialog-form").dialog("close");
                                    fn_util_desbloquearPantalla();
                                }
                                if (iResultado == 1) {
                                    fn_util_alert("", sNombreUsuario + ".Se ah Modificado Correctamente", "S");
                                }

                            }, function (reponse) {
                                fn_util_desbloquearPantalla();
                                fn_util_alert("", sNombreUsuario + ". Ocurrió un problema al modificar el registro, vuélvalo a intentar o comuníquese con su administrador", "E");
                            });



                        },
                        No: function () {

                            $(this).dialog("close");
                        }
                    },
                    close: function (event, ui) {
                        $(this).remove();
                    }
                });



            },
            "Cerrar": function () {
                $(this).dialog("close");
            }
        };
        var width = $(window).width();
        var height = $(window).height();

        $("#dialog-form").attr('title', title);

        $("#dialog-form").html(data);

        $("#dialog-form").dialog({
            autoOpen: true,
            height: "400",
            width: "600",
            modal: true,
            resizable: false,
            closeOnEscape: false,
            draggable: false,
            buttons: botones,
            dialogClass: 'no-close',
            beforeClose: function () {
                $(this).html("");
                $(this).dialog('destroy');
            }
        });
   // },

    }, function (data) {

        fn_util_desbloquearPantalla();
        fn_util_alert("", "Ocurrió un problema al cargar los datos del nivel, vuélvalo a intentar o comuníquese con su administrador.", "E", 100);
    });
}




/*-----este traia solo las letras dentro del dialogo  modificacion----------------*/

//function fn_EventoModificarUsuario(IdProducto) {
//    // fn_util_AjaxTypeHTML(VG_RUTA_SERVIDOR + 'Home/NuevoUsuario', [], function (data) {
//    debugger;
//    var sParams = [
//        "IdProducto", IdProducto,
//    ]; 
//    fn_util_AjaxTypeHTML(VG_RUTA_SERVIDOR + 'Home/BuscarUsuario', sParams, function (data) {
         
//        fn_util_desbloquearPantalla();


//        var title = "Modificar datos Alumnos";
//        var botones = {
//            "Grabar": function () {
//                var btnGrabar = $(".ui-dialog").contents().find("input[id='btnGrabar']");
//                btnGrabar.click();

//                var poAutonomia = {};
//                poAutonomia.idProducto = $("#txtUsiario").val();
//                poAutonomia.Nombres = $("#txtNombres").val();
//                poAutonomia.Stock = $("#txtCorreo").val();
//                poAutonomia.EstadoStock = $("#txtDni").val();
//                poAutonomia.PrecioCompra = $("#txtUsuario").val();
//                poAutonomia.PrecioVenta = $("#txtContraseña").val();
//                poAutonomia.Categoria = $("#txtContraseña").val();
//                poAutonomia.CategoriaDescripcion = $("#txtContraseña").val();
//                poAutonomia.TipoProducto = $("#txtContraseña").val();



//                if (poAutonomia.sNombres == 0) {
//                    fn_util_alert("", sNombreUsuario + ", Se debe seleccionar el Nombre", "W");
//                    return false;
//                }

//                if (poAutonomia.sCorreo == 0) {
//                    fn_util_alert("", sNombreUsuario + ", Se debe seleccionar el Estado de la Correo", "W");
//                    return false;
//                }

//                var sParam = { "poAutonomia": poAutonomia };

//                /*Mesaje de confirmación*/

//                $('<div id="divDialog"></div>').appendTo('body').html('<br/><br/><div>¿ ' + sNombreUsuario + ', Desea Guardar los cambios ?</div>').dialog({
//                    modal: true, title: 'Confirmación', zIndex: 1000, autoOpen: true,
//                    width: 'auto', resizable: false,
//                    buttons: {
//                        Si: function () {

//                            $(this).dialog("close");
//                            /***************************************************************/
//                            fn_util_bloquearPantalla("ModificandoUsuario");
//                            debugger;

//                            fn_util_AjaxWM_Obj(VG_RUTA_SERVIDOR + 'Home/GuardarProducto', sParam, function (result) {
//                                var iResultado = result.iResultado;
//                                fn_util_desbloquearPantalla();

//                                if (iResultado == 1) {
//                                    fn_util_bloquearPantalla();

//                                    TipoBusquedaTabla = 1;

//                                    var oTable = $('#tbl_MantenimientoUsuario').DataTable();
//                                    oTable.ajax.reload();

//                                    $("#dialog-form").dialog("close");
//                                    fn_util_desbloquearPantalla();
//                                }
//                                if (iResultado == 1) {
//                                    fn_util_alert("", sNombreUsuario + ".Se ah Modificado Correctamente", "S");
//                                }

//                            }, function (reponse) {
//                                fn_util_desbloquearPantalla();
//                                fn_util_alert("", sNombreUsuario + ". Ocurrió un problema al modificar el registro, vuélvalo a intentar o comuníquese con su administrador", "E");
//                            });



//                        },
//                        No: function () {

//                            $(this).dialog("close");
//                        }
//                    },
//                    close: function (event, ui) {
//                        $(this).remove();
//                    }
//                });



//            },
//            "Cerrar": function () {
//                $(this).dialog("close");
//            }
//        };
//        var width = $(window).width();
//        var height = $(window).height();

//        $("#dialog-form").attr('title', title);

//        $("#dialog-form").html(data);

//        $("#dialog-form").dialog({
//            autoOpen: true,
//            height: "400",
//            width: "600",
//            modal: true,
//            resizable: false,
//            closeOnEscape: false,
//            draggable: false,
//            buttons: botones,
//            dialogClass: 'no-close',
//            beforeClose: function () {
//                $(this).html("");
//                $(this).dialog('destroy');
//            }
//        });
//        // },

//    }, function (data) {

//        fn_util_desbloquearPantalla();
//        fn_util_alert("", "Ocurrió un problema al cargar los datos del nivel, vuélvalo a intentar o comuníquese con su administrador.", "E", 100);
//    });
//}

function fn_EventoModificarUsuario(IdProducto) {
    debugger;

    var sParams = [
        "IdProducto", IdProducto,
    ];
    // ✅ Validar que el IdRol sea 1 (Administrador)
    if (window.idRol !== 1) {
        fn_util_alert("Acceso Denegado", "Solo los usuarios con rol Administrador pueden eliminar productos.", "W");
        return;
    }
    fn_util_AjaxTypeHTML(VG_RUTA_SERVIDOR + 'Home/BuscarUsuario', sParams, function (data) {
        fn_util_desbloquearPantalla();

        var title = "Modificar datos Alumnos";

        var botones = {
            "Grabar": function () {
                var $dialog = $("#dialog-form");

                // Recolectar datos del formulario
                var poAutonomia = {};
                poAutonomia.IdProducto = $dialog.find("#txtProducto").val();
                poAutonomia.Nombres = $dialog.find("#txtNombreProducto").val();
                poAutonomia.Stock = $dialog.find("#txtStock").val();
                poAutonomia.EstadoStock = $dialog.find("#txEstadoStock").val();
                poAutonomia.PrecioCompra = $dialog.find("#txtPrecioCompra").val();
                poAutonomia.PrecioVenta = $dialog.find("#txtsPrecioVenta").val();
                poAutonomia.Categoria = $dialog.find("#txtsCategoria").val();
                poAutonomia.CategoriaDescripcion = $dialog.find("#txtCategoriaDescripcion").val();
                poAutonomia.TipoProducto = $dialog.find("#txtsTipoProducto").val();

                // Validaciones básicas
                if (!poAutonomia.Nombres) {
                    fn_util_alert("", "Debe ingresar el Nombre", "W");
                    return false;
                }

                if (!poAutonomia.Stock) {
                    fn_util_alert("", "Debe ingresar el Stock", "W");
                    return false;
                }

                var sParam = { "poAutonomia": poAutonomia };

                // Confirmación
                $('<div id="divDialog"></div>').appendTo('body').html('<br/><br/><div>¿Desea guardar los cambios?</div>').dialog({
                    modal: true,
                    title: 'Confirmación',
                    zIndex: 1000,
                    autoOpen: true,
                    width: 'auto',
                    resizable: false,
                    buttons: {
                        Si: function () {
                            $(this).dialog("close");

                            fn_util_bloquearPantalla("ModificandoUsuario");
                            debugger;

                            // Llamada AJAX para guardar producto
                            fn_util_AjaxWM_Obj(VG_RUTA_SERVIDOR + 'Home/GuardarProducto', sParam, function (result) {
                                fn_util_desbloquearPantalla(); // ✅ Desbloquear siempre

                                if (result.iResultado == 1) {
                                    var oTable = $('#tbl_MantenimientoUsuario').DataTable();
                                    oTable.ajax.reload();

                                    $("#dialog-form").dialog("close");
                                    fn_util_alert("", "Se ha modificado correctamente", "S");
                                } else {
                                    fn_util_alert("", "No se pudo modificar el registro", "E");
                                }

                            }, function (response) {
                                fn_util_desbloquearPantalla();
                                fn_util_alert("", "Ocurrió un problema al modificar el registro, inténtelo nuevamente o comuníquese con el administrador", "E");
                            });
                        },
                        No: function () {
                            $(this).dialog("close");
                        }
                    },
                    close: function () {
                        $(this).remove();
                    }
                });
            },
            "Cerrar": function () {
                $(this).dialog("close");
            }
        };

        // Crear el diálogo
        $("#dialog-form").attr('title', title);
        $("#dialog-form").html(data);

        $("#dialog-form").dialog({
            autoOpen: true,
            height: "400",
            width: "600",
            modal: true,
            resizable: false,
            closeOnEscape: false,
            draggable: false,
            buttons: botones,
            dialogClass: 'no-close',
            beforeClose: function () {
                $(this).html("");
                $(this).dialog('destroy');
            }
        });

    }, function () {
        fn_util_desbloquearPantalla();
        fn_util_alert("", "Ocurrió un problema al cargar los datos del nivel. Inténtelo nuevamente o comuníquese con su administrador.", "E", 100);
    });
}

console.log("→ ID ROL desde JS externo:", window.idRol);
 

function fn_EventoEliminarProducto(IdProducto) {
    var sParam = { "IdProducto": IdProducto };

    // Obtener IdRol desde Session (ya insertado en tu layout)
    var idRol = typeof idRol !== "undefined" ? parseInt(idRol) : 0;

    console.log("→ ID ROL:", idRol);

    // ✅ Validar que el IdRol sea 1 (Administrador)
    if (window.idRol !== 1) {
        fn_util_alert("Acceso Denegado", "Solo los usuarios con rol Administrador pueden eliminar productos.", "W");
        return;
    }

    // Mostrar confirmación
    $('<div id="divDialog"></div>').appendTo('body').html(
        '<br/><br/><div>¿Deseas eliminar el producto seleccionado?</div>'
    ).dialog({
        modal: true,
        title: 'Confirmación',
        zIndex: 1000,
        autoOpen: true,
        width: 'auto',
        resizable: false,
        buttons: {
            Si: function () {
                $(this).dialog("close");

                fn_util_bloquearPantalla("EliminandoProducto");

                fn_util_AjaxWM_Obj(
                    VG_RUTA_SERVIDOR + 'Home/EliminarProductoAlmacen',
                    sParam,
                    function (result) {
                        fn_util_desbloquearPantalla();

                        var iResultado = result.iResultado;
                        var mensaje = result.mensaje || "Operación completada.";

                        if (iResultado === 1) {
                            $('#tbl_MantenimientoUsuario').DataTable().ajax.reload();
                            fn_util_alert("Eliminado", mensaje, "S");
                        } else {
                            fn_util_alert("Error", mensaje, "E");
                        }
                    },
                    function (response) {
                        fn_util_desbloquearPantalla();
                        fn_util_alert("Error", "Ocurrió un problema al eliminar, comuníquese con su administrador", "E");
                    }
                );
            },
            No: function () {
                $(this).dialog("close");
            }
        },
        close: function () {
            $(this).remove();
        }
    });
}



function fn_EventoEliminarProduc2to(IdProducto) {
  
       
    var sParam = { "IdProducto": IdProducto };

    /*Mesaje de confirmación*/

    $('<div id="divDialog"></div>').appendTo('body').html('<br/><br/><div>¿ ' + sNombreUsuario + ', Desea Eliminar la Autonomía de Agencia ?</div>').dialog({
        modal: true, title: 'Confirmación', zIndex: 1000, autoOpen: true,
        width: 'auto', resizable: false,
        buttons: {
            Si: function () {

                $(this).dialog("close");
                /***************************************************************/
                fn_util_bloquearPantalla("EliminandoUsuario");
                fn_util_AjaxWM_Obj(VG_RUTA_SERVIDOR + 'Home/EliminarProductoAlmacen', sParam, function (result) {
                    var iResultado = result.iResultado;
                    fn_util_desbloquearPantalla();

               
                        
                    if (iResultado == 1) {

                  /*      TipoBusquedaTabla = 2;*/

                        var oTable = $('#tbl_MantenimientoUsuario').DataTable();
                        oTable.ajax.reload();

                    }
                    if (iResultado == 1) {
                        fn_util_alert("", sNombreUsuario + ". El Registro fue eliminado", "S");
                    }


                }, function (reponse) {
                    fn_util_desbloquearPantalla();
                    fn_util_alert("", sNombreUsuario + ". Ocurrió un problema al modificar el registro, vuélvalo a intentar o comuníquese con su administrador", "E");
                });



            },
            No: function () {

                $(this).dialog("close");
            }
        },
        close: function (event, ui) {
            $(this).remove();
        }
    });
}



//-------------------------------------------------
//fn_CambiarZona :: Cargar Combo
//-------------------------------------------------

function TipoUsuario() {
    var IdUsuario = $('#cboZona option:selected').val();
    $('#cboAgencia').html('');
    $('#cboAgencia').prop('disabled', true);

    fn_TipoUsuario(1);
}
//-------------------------------------------------
//fn_CargarAgencias :: Cargar Combo  
//-------------------------------------------------
function fn_TipoUsuario1(IdUsuario) {
    var VG_RUTA_SERVIDOR = '';
    var strCombo = "";
    var sParam = ["IdUsuario", IdUsuario];
    fn_util_AjaxSyncWM(
        VG_RUTA_SERVIDOR + "Home/TipoUsuario",
        sParam,
        function (data) {
            for (var x = 0; x < data.length; x++) {
                strCombo += "<option value=" + data[x].idTipoUsuario + ">" + data[x].Tipo + "</option>";
            }
            $("#cboAgencia").html(strCombo);
            $("#cboAgencia").prop('disabled', false);
        }
        , function (reponse) {
            fn_util_alert("", "Ocurrió un problema al cargar la lista de agencias, vuélvalo a intentar o comuníquese con su administrador.", "E", 10);
        });
}
function fn_TipoUsuario(IdUsuario) {
    var VG_RUTA_SERVIDOR = '';
    var strCombo = "";
    var sParam = ["1", IdUsuario];
    var strCombo = "<option value='99999'>Todas</option>";
    $.ajax({
        type: "GET", // Usa GET si estás llamando a un método que solo obtiene datos
        url: VG_RUTA_SERVIDOR + "Home/TipoUsuario", // URL al método del controlador
        data: { IdUsuario: IdUsuario }, // Parámetros que se enviarán al controlador
        dataType: "json", // Tipo de datos esperados del controlador
        success: function (data) {
            if (data.iError === 0) {
                // Itera sobre los resultados y crea las opciones del combo box
                for (var x = 0; x < data.data.length; x++) {
                    strCombo += "<option value='" + data.data[x].idTipoUsuario + "'>" + data.data[x].Tipo + "</option>";
                }
                $("#cboAgencia").html(strCombo); // Actualiza el combo box con las opciones
                $("#cboAgencia").prop('disabled', false); // Habilita el combo box
            } else {
                fn_util_alert("", data.sMensaje, "E", 10); // Muestra el mensaje de error devuelto
            }
        },
        error: function (response) {
            fn_util_alert("", "Ocurrió un problema al cargar la lista de agencias, vuélvalo a intentar o comuníquese con su administrador.", "E", 10);
        }
    });
}

//-------------------------------------------------------------
//fn_CargarAgencias :: Cargar Combo 
//-------------------------------------------------------------

 
function fn_EventoModificarUsuario1(IdUsuario) {
    debugger;
    var sParams = [ 
        "IdUsuario", IdUsuario, 
    ];
     
    debugger;
    fn_util_AjaxTypeHTML(VG_RUTA_SERVIDOR + 'Home/BuscarUsuario', sParams, function (data) {
  
        var botones = [{ "text": "Guardar", "class": "btnGrabar", "id": "btnGrabar", "click": function () { fn_GuardarProductoAhorroOrdenado(); } },
        { "text": "Cancelar", "class": "btnCerrar", "id": "btnCancelar", "click": function () { $(this).dialog("close"); } },];
       
        var title = "Modificar Listado Usuarios";
        var width = $(window).width();
        var height = $(window).height();
        $("#dialog-form").attr('title', title);
        $("#dialog-form").html(data);
        $("#dialog-form").dialog({
            autoOpen: true,
            height: "300",
            width: "700",
            modal: true,
            resizable: false,
            closeOnEscape: false,
            draggable: true,
            buttons: botones,
            dialogClass: 'no-close',
            beforeClose: function () {
                $(this).html("");
                $(this).dialog('destroy');
            }
        });
    },
        function (data) {
            fn_util_desbloquearPantalla();
            fn_util_alert("", "Ocurrió un problema al cargar los datos de los integrantes, vuélvalo a intentar o comuníquese con su administrador.", "E", 100);
        });


}

//-------------------------------------------------
//fn_NuevoUser :: 
//-------------------------------------------------

 

function fn_NuevoUser() {

    fn_util_AjaxTypeHTML(VG_RUTA_SERVIDOR + 'Home/NuevoUsuario', [], function (data) {

        var title = "Nuevo Producto";

        var botones = {
            "Grabar": function () {
                fn_GuardarUsuario();
            },
            "Cerrar": function () {
                $(this).dialog("close");
            }
        };
        var width = $(window).width();
        var height = $(window).height();

        $("#dialog-form").attr('title', title);

        $("#dialog-form").html(data);

        $("#dialog-form").dialog({
            autoOpen: true,
            height: "350",
            width: "500px",
            modal: true,
            resizable: false,
            closeOnEscape: false,
            draggable: false,
            buttons: botones,
            dialogClass: 'no-close',
            beforeClose: function () {
                $(this).html("");
                $(this).dialog('destroy');
            }
        });
    },
        function (data) {
            fn_util_desbloquearPantalla();
            fn_util_alert("", "Ocurrió un problema al cargar los datos del detalle, vuélvalo a intentar o comuníquese con su administrador.", "E", 100);
        });

}



function fn_PuevoProducto() {

    fn_util_AjaxTypeHTML(VG_RUTA_SERVIDOR + 'Home/NuevoProducto', [], function (data) {

        var title = "Nuevo Producto";

        var botones = {
            "Grabar": function () {
                fn_GuardarProducto();
            },
            "Cerrar": function () {
                $(this).dialog("close");
            }
        };
        var width = $(window).width();
        var height = $(window).height();

        $("#dialog-form").attr('title', title);

        $("#dialog-form").html(data);

        $("#dialog-form").dialog({
            autoOpen: true,
            height: "350",
            width: "500px",
            modal: true,
            resizable: false,
            closeOnEscape: false,
            draggable: false,
            buttons: botones,
            dialogClass: 'no-close',
            beforeClose: function () {
                $(this).html("");
                $(this).dialog('destroy');
            }
        });
    },
        function (data) {
            fn_util_desbloquearPantalla();
            fn_util_alert("", "Ocurrió un problema al cargar los datos del detalle, vuélvalo a intentar o comuníquese con su administrador.", "E", 100);
        });

}


//-------------------------------------------------
//fn_GuardarUsuario :: 
//-------------------------------------------------




function fn_GuardarUsuario() {

    debugger;

    var poUsuario = {};
    poUsuario.Nombres = $('#txtNombres').val();
    poUsuario.Dni = $('#txtDni').val();
    poUsuario.Correo = $('#txtCorreo').val();
    poUsuario.Usuario = $('#txtUsuario').val();
    poUsuario.Contraseña = $('#txtContraseña').val();
    poUsuario.combo = $('#cboAgencia').val();
    poUsuario.combo2 = $('#cboAgencia option:selected').val();
   
    var oParam = {
        "poUsuario": poUsuario
    };

    /*Mesaje de confirmación*/

    $('<div id="divDialog"></div>').appendTo('body').html('<br/><br/><div>' + sNombreUsuario + ' ¿Desea guardar los cambios?</div>').dialog({
        modal: true, title: 'Confirmación', zIndex: 1000, autoOpen: true,
        width: 'auto', resizable: false,
        buttons: {
            Si: function () {

                $(this).dialog("close");
                /***************************************************************/
                fn_util_bloquearPantalla("Guardando...");

                fn_util_AjaxWM_Obj(VG_RUTA_SERVIDOR + 'Home/GuardarRegistroUsuario', poUsuario, function (result) {
                    var iResultado = result.iResultado;
                    fn_util_desbloquearPantalla();


                    if (iResultado == 1) {
                        fn_util_bloquearPantalla();

                        TipoBusquedaTabla = 1;

                        var oTable;

                        oTable = $('#tbl_MantenimientoUsuario').DataTable();

                        oTable.ajax.reload();

                      

                        $("#dialog-form").dialog("close");
                        fn_util_desbloquearPantalla();
                    }

                    if (iResultado == 1) {
                        fn_util_alert("", sNombreUsuario + ".Se ah Registrado Correctamente", "S");
                    }



                }, function (reponse) {
                    fn_util_desbloquearPantalla();
                    fn_util_alert("", sNombreUsuario + ". Ocurrió un problema al realizar la operación, vuélvalo a intentar o comuníquese con su administrador", "E");
                });


            },
            No: function () {

                $(this).dialog("close");
            }
        },
        close: function (event, ui) {
            $(this).remove();
        }
    });

}



function fn_GuardarProducto() {
    var poProductos = {
        Nombres: $('#txtNombre').val(),
        Stock: $('#txtstock').val(),
        EstadoStock: $('#txtPrecioVenta').val(), // ⚠️ ¿Seguro que esto es EstadoStock?
        idcategoria: $('#txtidcategoria').val(),
        PrecioCompra: $('#txtprecioCompra').val(),
        PrecioVenta: $('#txtPrecioVenta').val()
    };

    $('<div id="divDialog"></div>').appendTo('body').html(
        '<br/><br/><div>' + sNombreUsuario + ', ¿Desea guardar los cambios?</div>'
    ).dialog({
        modal: true,
        title: 'Confirmación',
        zIndex: 1000,
        autoOpen: true,
        width: 'auto',
        resizable: false,
        buttons: {
            Si: function () {
                $(this).dialog("close");
                fn_util_bloquearPantalla("Guardando...");

                fn_util_AjaxWM_Obj(
                    VG_RUTA_SERVIDOR + 'Home/RegistrarProducto',
                    poProductos,
                    function (result) {
                        fn_util_desbloquearPantalla();
                        var iResultado = result.iResultado;

                        if (iResultado == 1) {
                            fn_util_alert("", sNombreUsuario + ". Se ha registrado correctamente", "S");

                            // ✅ Refrescar la tabla completa
                            fn_cargarDatosProductosAhorro();

                            // ✅ Cerrar el formulario
                            $("#dialog-form").dialog("close");

                            // ✅ Limpiar campos
                            limpiarCamposProducto();
                        } else {
                            fn_util_alert("Error", "No se pudo registrar el producto", "E");
                        }
                    },
                    function (response) {
                        fn_util_desbloquearPantalla();
                        fn_util_alert("", sNombreUsuario + ". Ocurrió un problema, comuníquese con su administrador", "E");
                    }
                );
            },
            No: function () {
                $(this).dialog("close");
            }
        },
        close: function () {
            $(this).remove();
        }
    });
}

function limpiarCamposProducto() {
    $('#txtNombre').val('');
    $('#txtstock').val('');
    $('#txtPrecioVenta').val('');
    $('#txtidcategoria').val('');
    $('#txtprecioCompra').val('');
    $('#txtPrecioVenta').val('');
}
