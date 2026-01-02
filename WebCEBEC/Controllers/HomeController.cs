using iTextSharp.text;
using iTextSharp.text.pdf;
using Newtonsoft.Json;
using OfficeOpenXml;
using OfficeOpenXml.Style;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.IO;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using WebCEBEC.Entidades;
 
//maso
namespace WebCEBEC.Controllers
{
    public class HomeController : Controller
    {

        static string sSessionArchivoExportarNombre = "sSessionArchivoExportarNombre";
       // private object con;
        private const string sSFileBytesPagos = "fileBytes";
        private const string sSFileBytes = "fileBytes";
        private const string sSFileBytesCV = "fileBytes";
        public ActionResult Index()
        {
            return View();
        }

        public ActionResult About()
        {
            ViewBag.Message = "Your application description page.";

            return View();
        }

        public ActionResult Contact()
        {
            ViewBag.Message = "Your contact page.";

            return View();
        }


        [HttpPost]
        public JsonResult MatenimientoUsuario1(int iDato, int date)
        {


            var objResultado = new object();
            try
            {
                List<EnUsuario> IePersona = new List<EnUsuario>();

                EnUsuario oEnPersona = new EnUsuario();

                  
                objResultado = new
                {
                    SearchText = string.Empty,
                    ShowChildren = true,
                    iTotalRecords = IePersona.Count(),


                    aaData = IePersona
                };
            }
            catch (Exception ex)
            {   
                throw ex;
            }
            return Json(objResultado);
        }


        public JsonResult MantenimientoUsuario(int iDato, int date)
        {
            var objResultado = new object();
            try
            {
                List<EnUsuario> IePersona = new List<EnUsuario>();

                using (SqlConnection con = new SqlConnection(System.Configuration.ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString))
                {
                    using (SqlCommand cmd = new SqlCommand("Listar_Producto", con))
                    {
                        cmd.CommandType = CommandType.StoredProcedure;

                      
                        con.Open();
                        using (SqlDataReader dr = cmd.ExecuteReader())
                        {
                            while (dr.Read())
                            {
                                EnUsuario oEnPersona = new EnUsuario();
                                // Asigna los valores de la base de datos a las propiedades del objeto
                                //oEnPersona.IdUsuario = dr["IdUsuario"].ToString();
                                oEnPersona.IdProducto = Convert.ToInt32(dr["IdProducto"]);
                                oEnPersona.Nombres =  dr["Nombre"].ToString();
                                oEnPersona.Stock = Convert.ToInt32(dr["Stock"]);
                                oEnPersona.EstadoStock = dr["EstadoStock"].ToString();
                                oEnPersona.PrecioCompra = Convert.ToDecimal(dr["PrecioCompra"]);
                                oEnPersona.PrecioVenta = Convert.ToDecimal(dr["PrecioVenta"]);
                                oEnPersona.Categoria = dr["Categoria"].ToString();
                                oEnPersona.CategoriaDescripcion = dr["CategoriaDescripcion"].ToString();
                                oEnPersona.TipoProducto = dr["TipoProducto"].ToString();
                                // Continúa asignando otras propiedades

                                IePersona.Add(oEnPersona);
                            }
                        }
                    }
                }

                objResultado = new
                {
                    SearchText = string.Empty,
                    ShowChildren = true,
                    iTotalRecords = IePersona.Count(),
                    aaData = IePersona
                };
            }
            catch (Exception ex)
            {
                // Maneja la excepción adecuadamente
                return Json(new { success = false, message = ex.Message });
            }

            return Json(objResultado, JsonRequestBehavior.AllowGet);
        }





        /*------este se agrego -----------*/

        [HttpPost]
        public ActionResult BuscarUsuario(int IdProducto)  //de intermerario con obtener_usuario (bd) con la vista ,presenta los datos extraidos a traves de interfaz usuario (formulario)
        {
            var objResultado = new object();
            try
            {
                // Llama al método Obtener_Usuario directamente
                List<EnUsuario> IePersona = Obtener_Producto(new EnUsuario(), IdProducto);

                if (IePersona != null && IePersona.Count > 0)
                {
                    // Asigna los valores a ViewBag
                    ViewBag.idProducto = IePersona[0].IdProducto;
                    ViewBag.sNombre = IePersona[0].Nombre;
                    ViewBag.sStock = IePersona[0].Stock;
                    ViewBag.sEstadoStock = IePersona[0].EstadoStock;
                    ViewBag.sPrecioCompra = IePersona[0].PrecioCompra;
                    ViewBag.sPrecioVenta = IePersona[0].PrecioVenta;
                    ViewBag.sCategoria = IePersona[0].Categoria;
                    ViewBag.sCategoriaDescripcion = IePersona[0].CategoriaDescripcion;
                    ViewBag.sTipoProducto = IePersona[0].TipoProducto;
                 
                }

                objResultado = new
                {
                    SearchText = string.Empty,
                    ShowChildren = true,
                    iTotalRecords = IePersona.Count(),
                    aaData = IePersona
                };
            }
            catch (Exception ex)
            {
                throw ex; // Considera manejar la excepción de manera más segura en un entorno de producción
            }

            return PartialView("ListadoMantenimiento2");
        }



        /*--------------------*/
        public List<EnUsuario> Obtener_Producto(EnUsuario enPersona, int IdProducto)  //este interactua directamente con la bd 
        {
            var lsProducto = new List<EnUsuario>();

            // Asegúrate de reemplazar "tu_cadena_de_conexion" con tu cadena de conexión real
            using (SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString))
            {
                // Abre la conexión
                con.Open();

                using (SqlCommand cmd = new SqlCommand("Buscar_Producto", con))  // Asigna la conexión al comando
                {
                    cmd.CommandType = CommandType.StoredProcedure;
                    cmd.Parameters.AddWithValue("@IdProducto", IdProducto);

                    using (SqlDataReader drd = cmd.ExecuteReader()) // Ahora la conexión está inicializada
                    {
                        if (drd != null)
                        {
                            int pos_IdProducto = drd.GetOrdinal("IdProducto");
                            int pos_Nombre = drd.GetOrdinal("Nombre");
                            int pos_Stock = drd.GetOrdinal("Stock");
                            int pos_EstadoStock = drd.GetOrdinal("EstadoStock");
                            int pos_PrecioCompra = drd.GetOrdinal("PrecioCompra");
                            int pos_PrecioVenta = drd.GetOrdinal("PrecioVenta");
                            int pos_Categoria  = drd.GetOrdinal("Categoria");
                            int pos_CategoriaDescripcion = drd.GetOrdinal("CategoriaDescripcion");
                            int pos_TipoProducto = drd.GetOrdinal("TipoProducto");

                            while (drd.Read())
                            {
                                EnUsuario oenLeer = new EnUsuario();

                                oenLeer.IdProducto = drd.IsDBNull(pos_IdProducto) ? 0 : drd.GetInt32(pos_IdProducto);
                                oenLeer.Nombre = drd.IsDBNull(pos_Nombre) ? string.Empty : drd.GetString(pos_Nombre);
                                oenLeer.Stock = drd.IsDBNull(pos_Stock) ? 0 : drd.GetInt32(pos_Stock);
                                oenLeer.EstadoStock = drd.IsDBNull(pos_EstadoStock) ? string.Empty : drd.GetString(pos_EstadoStock); 
                                oenLeer.PrecioCompra = drd.IsDBNull(pos_PrecioCompra) ? 0 : drd.GetDecimal(pos_PrecioCompra);
                                oenLeer.PrecioVenta = drd.IsDBNull(pos_PrecioVenta) ? 0 : drd.GetDecimal(pos_PrecioVenta);
                                oenLeer.Categoria = drd.IsDBNull(pos_Categoria) ? string.Empty : drd.GetString(pos_Categoria);
                                oenLeer.CategoriaDescripcion = drd.IsDBNull(pos_CategoriaDescripcion) ? string.Empty : drd.GetString(pos_CategoriaDescripcion);
                                oenLeer.TipoProducto = drd.IsDBNull(pos_TipoProducto) ? string.Empty : drd.GetString(pos_TipoProducto);


                                lsProducto.Add(oenLeer);
                            }
                        }
                    }
                }
            }

            return lsProducto.ToList();
        }

        /*--------------------*/


        [HttpPost]
        public JsonResult GuardarUsuario(EnUsuario poAutonomia)
        {

            var objResultado = new object();
            try
            {



                // Llama al método ObtenerUsuario3 directamente
                List<EnUsuario> resultado = GuardarUsuario3(poAutonomia);


                objResultado = new
                {

                    iError = 1,
                    sMensaje = "Ingreso"
                };
                //using (Service1Client oo = new Service1Client())
                //{
                //      oo.GuardarUsuario(poAutonomia) ;

                //}

                objResultado = new
                {
                    iResultado = 1
                };

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(objResultado);
        }

        /*--------------------*/
        public List<EnUsuario> GuardarUsuario3(EnUsuario poAutonomia)
        {
            List<EnUsuario> usuarios = new List<EnUsuario>();
            try
            {
                // Declara y configura la conexión a la base de datos
                using (SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString))
                {
                    con.Open();
                    SqlCommand cmd = new SqlCommand("GuardarUsuario", con);
                    cmd.CommandType = CommandType.StoredProcedure;
                    cmd.Parameters.AddWithValue("@IdUsuario", poAutonomia.IdUsuario);
                    cmd.Parameters.AddWithValue("@Usuario", poAutonomia.Usuario);
                    cmd.Parameters.AddWithValue("@Nombres", poAutonomia.Nombres);
                    cmd.Parameters.AddWithValue("@Dni", poAutonomia.Dni);
                    cmd.Parameters.AddWithValue("@Contraseña", poAutonomia.Contraseña);
                    cmd.Parameters.AddWithValue("@Correo", poAutonomia.Correo);

                    cmd.ExecuteNonQuery();

                    con.Close();
                }
            }
            catch (Exception ex)
            {
                throw new Exception("Error SQL: " + ex.Message);
            }
            return usuarios;
        }


        /*--------------------*/


        [HttpPost]
        public JsonResult GuardarProducto(EnUsuario poAutonomia)
        {

            var objResultado = new object();
            try
            {



                // Llama al método ObtenerUsuario3 directamente
                List<EnUsuario> resultado = AlmacenarProducto(poAutonomia);


                objResultado = new
                {

                    iError = 1,
                    sMensaje = "Ingreso"
                };
                //using (Service1Client oo = new Service1Client())
                //{
                //      oo.GuardarUsuario(poAutonomia) ;

                //}

                objResultado = new
                {
                    iResultado = 1
                };

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(objResultado);
        }
        public List<EnUsuario> AlmacenarProducto(EnUsuario poAutonomia)
        {
            List<EnUsuario> usuarios = new List<EnUsuario>();
            try
            {
                // Declara y configura la conexión a la base de datos
                using (SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString))
                {
                    con.Open();
                    SqlCommand cmd = new SqlCommand("SP_ModificarProductoAlmacen", con);
                    cmd.CommandType = CommandType.StoredProcedure;
                    cmd.Parameters.AddWithValue("@IdProducto", poAutonomia.IdProducto);
                    cmd.Parameters.AddWithValue("@Nombre", poAutonomia.Nombres);
                    cmd.Parameters.AddWithValue("@Stock", poAutonomia.Stock);
                    cmd.Parameters.AddWithValue("@PrecioCompra", poAutonomia.PrecioCompra);
                    cmd.Parameters.AddWithValue("@PrecioVenta", poAutonomia.PrecioVenta); 

                    cmd.ExecuteNonQuery();

                    con.Close();
                }
            }
            catch (Exception ex)
            {
                throw new Exception("Error SQL: " + ex.Message);
            }
            return usuarios;
        }

        [HttpPost]
        public JsonResult RegistrarUsuario(string Usuario, string Clave, string Rol)
        {
            string mensaje = "";
            using (SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString))
            {
                SqlCommand cmd = new SqlCommand("sp_RegistrarUsuario", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@Usuario", Usuario);
                cmd.Parameters.AddWithValue("@Clave", Clave);
                cmd.Parameters.AddWithValue("@Rol", Rol);
                cmd.Parameters.Add("@Mensaje", SqlDbType.VarChar, 100).Direction = ParameterDirection.Output;

                con.Open();
                cmd.ExecuteNonQuery();
                mensaje = cmd.Parameters["@Mensaje"].Value.ToString();
            }

            return Json(new { mensaje });
        }


        [HttpPost]
        public JsonResult RegistrarProducto2(string Usuario, string Clave, string Rol)
        {
            string mensaje = "";
            using (SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString))
            {
                SqlCommand cmd = new SqlCommand("sp_RegistrarUsuario", con);
                cmd.CommandType = CommandType.StoredProcedure;
                cmd.Parameters.AddWithValue("@Usuario", Usuario);
                cmd.Parameters.AddWithValue("@Clave", Clave);
                cmd.Parameters.AddWithValue("@Rol", Rol);
                cmd.Parameters.Add("@Mensaje", SqlDbType.VarChar, 100).Direction = ParameterDirection.Output;

                con.Open();
                cmd.ExecuteNonQuery();
                mensaje = cmd.Parameters["@Mensaje"].Value.ToString();
            }

            return Json(new { mensaje });
        }


        [HttpPost]
        public JsonResult RegistrarProducto2(string Nombres, int Stock, string EstadoStock, string idcategoria, decimal PrecioCompra, decimal PrecioVenta)
        {
            string mensaje = "";
            using (SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString))
            {
                SqlCommand cmd = new SqlCommand("sp_InsertarProductoAlmacen", con);
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@Nombre", Nombres);
                cmd.Parameters.AddWithValue("@Stock", Stock);
                 
                cmd.Parameters.AddWithValue("@IdCategoria", idcategoria);
                cmd.Parameters.AddWithValue("@PrecioCompra", PrecioCompra);
                cmd.Parameters.AddWithValue("@PrecioVenta", PrecioVenta);
                cmd.Parameters.Add("@Mensaje", SqlDbType.VarChar, 100).Direction = ParameterDirection.Output;

                con.Open();
                cmd.ExecuteNonQuery();
                mensaje = cmd.Parameters["@Mensaje"].Value.ToString();
            }

            return Json(new { mensaje });
        }

        [HttpPost]
        public JsonResult RegistrarProducto(string Nombres, int Stock, string EstadoStock, string idcategoria, decimal PrecioCompra, decimal PrecioVenta)
        {
            int iResultado = 0;
            string mensaje = "";

            using (SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString))
            {
                SqlCommand cmd = new SqlCommand("sp_RegistrarProducto", con);
                cmd.CommandType = CommandType.StoredProcedure;

                cmd.Parameters.AddWithValue("@Nombres", Nombres);
                cmd.Parameters.AddWithValue("@Stock", Stock);
                cmd.Parameters.AddWithValue("@IdCategoria", idcategoria);
                cmd.Parameters.AddWithValue("@PrecioCompra", PrecioCompra);
                cmd.Parameters.AddWithValue("@PrecioVenta", PrecioVenta);

                // Salida
                cmd.Parameters.Add("@Mensaje", SqlDbType.VarChar, 100).Direction = ParameterDirection.Output;

                con.Open();
                int filasAfectadas = cmd.ExecuteNonQuery();
                mensaje = cmd.Parameters["@Mensaje"].Value.ToString();

                // Solo si se insertó algo, retorna iResultado = 1
                if (filasAfectadas > 0)
                {
                    iResultado = 1;
                }
            }

            return Json(new { iResultado, mensaje });
        }


        public ActionResult GenerarReportePdf()
        {
            // Datos desde la base de datos
            string connectionString = ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString;
            var listaProductos = new List<ProductoDTO>();

            using (SqlConnection con = new SqlConnection(connectionString))
            {
                SqlCommand cmd = new SqlCommand(@"
            SELECT
                p.IdProducto,
                p.Nombre,
                p.Stock,
                p.PrecioCompra,
                p.PrecioVenta,
                c.Nombre AS Categoria
            FROM ProductAlmacen p
            INNER JOIN Categorias c ON p.IdCategoria = c.IdCategoria
        ", con);

                con.Open();
                SqlDataReader reader = cmd.ExecuteReader();
                while (reader.Read())
                {
                    listaProductos.Add(new ProductoDTO
                    {
                        IdProducto = Convert.ToInt32(reader["IdProducto"]),
                        Nombre = reader["Nombre"].ToString(),
                        Stock = Convert.ToInt32(reader["Stock"]),
                        PrecioCompra = Convert.ToDecimal(reader["PrecioCompra"]),
                        PrecioVenta = Convert.ToDecimal(reader["PrecioVenta"]),
                        Categoria = reader["Categoria"].ToString()
                    });
                }
            }

            // Crear PDF
            MemoryStream stream = new MemoryStream();
            Document pdfDoc = new Document(PageSize.A4, 25, 25, 30, 30);
            PdfWriter.GetInstance(pdfDoc, stream).CloseStream = false;

            pdfDoc.Open();

            Font titleFont = FontFactory.GetFont(FontFactory.HELVETICA_BOLD, 16);
            Font headerFont = FontFactory.GetFont(FontFactory.HELVETICA_BOLD, 12);
            Font bodyFont = FontFactory.GetFont(FontFactory.HELVETICA, 10);

            pdfDoc.Add(new Paragraph("Reporte de Productos", titleFont));
            pdfDoc.Add(new Paragraph(" ")); // Espacio

            PdfPTable table = new PdfPTable(6);
            table.WidthPercentage = 100;
            table.SetWidths(new float[] { 1.2f, 3f, 1f, 1.2f, 1.2f, 2f }); 

            // Encabezados
            string[] headers = { "ID", "Nombre", "Stock", "Compra", "Venta", "Categoría" };
            foreach (var header in headers)
            {
                PdfPCell cell = new PdfPCell(new Phrase(header, headerFont));
                cell.BackgroundColor = new BaseColor(220, 220, 220);
                cell.HorizontalAlignment = Element.ALIGN_CENTER;
                table.AddCell(cell);
            }

            // Filas
            foreach (var p in listaProductos)
            {
                table.AddCell(new Phrase(p.IdProducto.ToString(), bodyFont));
                table.AddCell(new Phrase(p.Nombre, bodyFont));
                table.AddCell(new Phrase(p.Stock.ToString(), bodyFont));
                table.AddCell(new Phrase(p.PrecioCompra.ToString("F2"), bodyFont));
                table.AddCell(new Phrase(p.PrecioVenta.ToString("F2"), bodyFont));
                table.AddCell(new Phrase(p.Categoria, bodyFont));
            }

            pdfDoc.Add(table);
            pdfDoc.Close();

            stream.Position = 0;
            return File(stream, "application/pdf", "ReporteProductos.pdf");
        }




        //DE ELIMINAR
        /*-------------------*/

        [HttpPost]
        public JsonResult EliminarUsuario(int IdUsuario)
        {

            var objResultado = new object();
            try
            {

                // Llama al método EliminarUsuario3 directamente
                string mensaje = EliminarUsuario3(IdUsuario);

                objResultado = new
                {

                    iError = 1,
                    sMensaje = "Ingreso"
                };
                //using (Service1Client oo = new Service1Client())
                //{
                //    oo.EliminarUsuario(IdUsuario);

                //}

                objResultado = new
                {
                    iResultado = 1
                };

            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(objResultado);
        }


        public string EliminarUsuario3(int IdUsuario)
        {
            string mensaje = "Éxito";
            try
            {
                using (SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString))
                {
                    con.Open();
                    SqlCommand cmd = new SqlCommand("EliminarUsuario", con);
                    cmd.CommandType = CommandType.StoredProcedure;
                    cmd.Parameters.AddWithValue("@IdUsuario", IdUsuario);

                    cmd.ExecuteNonQuery();

                    con.Close();
                }
            }
            catch (Exception ex)
            {
                mensaje = "Error SQL: " + ex.Message;
            }
            return mensaje;
        }


        [HttpPost]
        public JsonResult EliminarProductoAlmacen(int IdProducto)
        {
            string mensaje = "Éxito";
            int iResultado = 1;

            try
            {
                using (SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString))
                using (SqlCommand cmd = new SqlCommand("SP_EliminarProductoAlmacen", con))
                {
                    cmd.CommandType = CommandType.StoredProcedure;

                    cmd.Parameters.AddWithValue("@IdProducto", IdProducto);
                    cmd.Parameters.AddWithValue("@EsAdministrador", 1); // puedes personalizar si deseas pasarlo desde frontend

                    SqlParameter outputMensaje = new SqlParameter("@Mensaje", SqlDbType.NVarChar, 200)
                    {
                        Direction = ParameterDirection.Output
                    };
                    cmd.Parameters.Add(outputMensaje);

                    con.Open();
                    cmd.ExecuteNonQuery();

                    mensaje = outputMensaje.Value?.ToString() ?? "";
                }
            }
            catch (Exception ex)
            {
                mensaje = "Error SQL: " + ex.Message;
                iResultado = 0;
            }

            return Json(new { iResultado = iResultado, mensaje = mensaje }, JsonRequestBehavior.AllowGet);
        }

        /*---------------XDXD-----*/
        public List<EnUsuario> backObtener_Usuario(EnUsuario enPersona, int idUsuario)
        {
            var lsProducto = new List<EnUsuario>();

            // Asegúrate de usar 'using' para gestionar el ciclo de vida de la conexión
            using (SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString))
            {
                con.Open(); // Abre la conexión

                using (SqlCommand cmd = new SqlCommand("Buscar_Usuario", con)) // Asocia la conexión con el SqlCommand
                {
                    cmd.CommandType = CommandType.StoredProcedure;
                    cmd.Parameters.AddWithValue("@idUsuario", idUsuario);

                    // Ejecuta el lector de datos
                    using (SqlDataReader drd = cmd.ExecuteReader())
                    {
                        if (drd != null)
                        {
                            int pos_IdUsuario = drd.GetOrdinal("IdUsuario");
                            int pos_Nombres = drd.GetOrdinal("Nombres");
                            int pos_Dni = drd.GetOrdinal("Dni");
                            int pos_Correo = drd.GetOrdinal("Correo");
                            int pos_Usuario = drd.GetOrdinal("Usuario");
                            int pos_Contraseña = drd.GetOrdinal("Contraseña");
                            int pos_bEstado = drd.GetOrdinal("bEstado");
                            int pos_bEliminado = drd.GetOrdinal("bEliminado");

                            while (drd.Read())
                            {
                                EnUsuario oenLeer = new EnUsuario
                                {
                                    IdUsuario = drd.IsDBNull(pos_IdUsuario) ? 0 : drd.GetInt32(pos_IdUsuario),
                                    Nombres = drd.IsDBNull(pos_Nombres) ? string.Empty : drd.GetString(pos_Nombres),
                                    Dni = drd.IsDBNull(pos_Dni) ? string.Empty : drd.GetString(pos_Dni),
                                    Correo = drd.IsDBNull(pos_Correo) ? string.Empty : drd.GetString(pos_Correo),
                                    Usuario = drd.IsDBNull(pos_Usuario) ? string.Empty : drd.GetString(pos_Usuario),
                                    Contraseña = drd.IsDBNull(pos_Contraseña) ? string.Empty : drd.GetString(pos_Contraseña),
                                    bEstado = drd.IsDBNull(pos_bEstado) ? string.Empty : drd.GetString(pos_bEstado),
                                    bEliminado = drd.IsDBNull(pos_bEliminado) ? string.Empty : drd.GetString(pos_bEliminado)
                                };
                                lsProducto.Add(oenLeer);
                            }
                        }
                    }
                }
            }

            return lsProducto.ToList();
        }

         

        [HttpPost]
        public JsonResult BuscarUsuario1(EnUsuario enPersona, int idUsuario)
        {
            var objResultado = new object();
            try
            {
                List<EnUsuario> IePersona = new List<EnUsuario>();

                EnUsuario oEnPersona = new EnUsuario();

                //using (Service1Client oo = new Service1Client())
                //{
                //    IePersona = oo.Obtener_Usuario(oEnPersona, idUsuario).ToList();
                //}
                objResultado = new
                {
                    SearchText = string.Empty,
                    ShowChildren = true,
                    iTotalRecords = IePersona.Count(),


                    aaData = IePersona
                };
            }
            catch (Exception ex)
            {
                throw ex;
            }
            return Json(objResultado);
        }
        

        [HttpPost]
        public JsonResult GuardarRegistroUsuario(EnUsuario poUsuario)
        {
          //  string mensaje = "";
            List<EnUsuario> usuarios = new List<EnUsuario>();

            try
            {
                using (SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString))
                {
                    con.Open();
                    using (SqlCommand cmd = new SqlCommand("GuardarRegistroUsuario", con))
                    {
                        cmd.CommandType = CommandType.StoredProcedure;
                        cmd.Parameters.AddWithValue("@Usuario", poUsuario.Usuario);
                        cmd.Parameters.AddWithValue("@Nombres", poUsuario.Nombres);
                        cmd.Parameters.AddWithValue("@Dni", poUsuario.Dni);
                        cmd.Parameters.AddWithValue("@Contraseña", poUsuario.Contraseña);   
                        cmd.Parameters.AddWithValue("@Correo", poUsuario.Correo);

                        // Ejecutar el comando
                        cmd.ExecuteNonQuery();
                    }
                }

                // Suponiendo que el resultado es 1 para éxito
                return Json(new { iResultado = 1 });
            }
            catch (Exception ex)
                {
                    // Manejo de errores
                return Json(new { iResultado = 0, error = ex.Message });
            }
        }

        //[HttpPost]
        //public JsonResult ValidarLogin(EnUsuario poUsuario)
        //{
        //    string mensaje = "";

        //    try
        //    {
        //        using (SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString))
        //        {
        //            using (SqlCommand cmd = new SqlCommand("sp_LoginUsuario", con))
        //            {
        //                cmd.CommandType = CommandType.StoredProcedure;
        //                cmd.Parameters.AddWithValue("@Usuario", poUsuario.Usuario);
        //                cmd.Parameters.AddWithValue("@Clave", poUsuario.Clave);

        //                SqlParameter pMensaje = new SqlParameter("@Mensaje", SqlDbType.VarChar, 100);
        //                pMensaje.Direction = ParameterDirection.Output;
        //                cmd.Parameters.Add(pMensaje);

        //                con.Open(); // ✅ Solo una vez
        //                cmd.ExecuteNonQuery();
        //                mensaje = pMensaje.Value?.ToString() ?? "Mensaje vacío";
        //            }
        //        }

        //        // ✅ Este return faltaba
        //        return Json(new { mensaje = mensaje });
        //    }
        //    catch (Exception ex)
        //    {
        //        // Captura errores y los devuelve como JSON
        //        return Json(new { iResultado = 0, error = ex.Message });
        //    }
        //}

        [HttpPost]
        public JsonResult ValidarLogin(EnUsuario poUsuario)
        {
            string mensaje = "";
            int resultado = 0;
            int idRol = 0;

            try
            {
                using (SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString))
                using (SqlCommand cmd = new SqlCommand("sp_LoginUsuario", con))
                {
                    cmd.CommandType = CommandType.StoredProcedure;
                    cmd.Parameters.AddWithValue("@Usuario", poUsuario.Usuario);
                    cmd.Parameters.AddWithValue("@Clave", poUsuario.Clave);

                    // ✅ Parámetro OUTPUT para Mensaje
                    SqlParameter pMensaje = new SqlParameter("@Mensaje", SqlDbType.VarChar, 100)
                    {
                        Direction = ParameterDirection.Output
                    };
                    cmd.Parameters.Add(pMensaje);

                    // ✅ Parámetro OUTPUT para IdRol (ESTO es lo que faltaba)
                    SqlParameter pIdRol = new SqlParameter("@IdRol", SqlDbType.Int)
                    {
                        Direction = ParameterDirection.Output
                    };
                    cmd.Parameters.Add(pIdRol);

                    con.Open();
                    cmd.ExecuteNonQuery(); // SIN reader, porque todo va por parámetros de salida

                    mensaje = pMensaje.Value?.ToString() ?? "";
                    idRol = pIdRol.Value != DBNull.Value ? Convert.ToInt32(pIdRol.Value) : 0;

                    if (!string.IsNullOrEmpty(mensaje) && mensaje.ToLower().Contains("bienvenido"))
                    {
                        resultado = 1;
                        Session["UsuarioLogueado"] = poUsuario.Usuario;
                        Session["IdRol"] = idRol;
                    }
                }

                return Json(new { resultado = resultado, mensaje = mensaje, idRol = idRol });
            }
            catch (Exception ex)
            {
                return Json(new { resultado = 0, mensaje = "Error: " + ex.Message, idRol = 0 });
            }
        }





        [HttpPost]
            public JsonResult IngresarProducto(EnUsuario poUsuario)
            {
                string mensaje = "";

                try
                {
                    using (SqlConnection con = new SqlConnection(ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString))
                    using (SqlCommand cmd = new SqlCommand("sp_InsertarProducto", con))
                    {
                        cmd.CommandType = CommandType.StoredProcedure;
                        cmd.Parameters.AddWithValue("@Nombre", poUsuario.Nombre);
                        cmd.Parameters.AddWithValue("@Categoria", poUsuario.Categoria);
                        cmd.Parameters.AddWithValue("@Cantidad", poUsuario.Cantidad);
                        cmd.Parameters.AddWithValue("@Precio", poUsuario.Precio);

                        SqlParameter pMensaje = new SqlParameter("@Mensaje", SqlDbType.NVarChar, 100)
                        {
                            Direction = ParameterDirection.Output
                        };
                        cmd.Parameters.Add(pMensaje);

                        con.Open();
                        cmd.ExecuteNonQuery();

                        mensaje = pMensaje.Value?.ToString() ?? "Sin respuesta del procedimiento.";
                    }
                }
                catch (Exception ex)
                {
                    return Json(new { iResultado = 0, mensaje = "Error: " + ex.Message });
                }

                return Json(new { iResultado = 1, mensaje = mensaje });
            }
      

        public ActionResult ListadoMantenimiento()
        {
            return View("");
        }
        public ActionResult IngresoProductoAlmacen()
        {
            return View("");
        }

        public ActionResult RegistroLogin()
        {
            return View("");
        }

        [HttpPost]
        public PartialViewResult ListadoMantenimiento2()
        {
            return PartialView("ListadoMantenimiento2");
            //return PartialView();
        }

        [HttpPost]
        public PartialViewResult NuevoUsuario()
        {
            return PartialView("NuevoUsuario");
            //return PartialView();
        }


        [HttpPost]
        public PartialViewResult NuevoProducto()
        {
            return PartialView("NuevoProducto");
            //return PartialView();
        }

        public ActionResult Login()
        {
            return View();
        }

        [HttpPost]
        public PartialViewResult NuevoUsuario1()
        {
            return PartialView();
            //return PartialView();
        }

        [HttpPost]
     
        public ActionResult Generaciontxt()
        {
            return View();
        }

        public ActionResult Reports()
        {
            return View();
        }

        public ActionResult ReportCharts()
        {
            return View();
        }

        public ActionResult Jubilare()
        {
            return View();
        }
        public ActionResult NuevoAlumno()
        {
            return View();
        }

        public ActionResult IndexCebec()
        {
            return View();
        }

        public ActionResult ModuloCebec()
        {
            return View();
        }

        public ActionResult ModuloJuegos()
        {
            return View();
        }

        public ActionResult ModuloMatematico()
        {
            return View();
        }

        public ActionResult ModuloFigurasGeometricas()
        {
            return View();
        }
        public ActionResult CuestionarioGeometrico()
        {
            return View();
        }
        public ActionResult MoverFormasGeometrica()
        {
            return View();
        }

        public FileResult DownloadPagos(int piFlag)
        {

            string fileName = string.Empty;
            byte[] fileBytes = null;
            string sMascaraTiempo = "_yyyy_MM_dd_HH_mm_ss";
            try
            {
                fileName = "PruebasLocalmente" + DateTime.Now.ToString(sMascaraTiempo) + ".xls"; //Cambia de acuerdo al tipo de archivo en ws
                //fileName = "AMORTIZACIONES_MASIVAS" + ".xls";
                fileBytes = (byte[])Session[sSFileBytesPagos];
            }
            catch (Exception ex)
            {
                   throw ex;
            }

            return File(fileBytes, System.Net.Mime.MediaTypeNames.Application.Octet, fileName);

        }

         
        public FileResult Download(int piFlag)
        {

            string fileName = string.Empty;
            byte[] fileBytes = null;
            try
            {
                switch (piFlag)
                {
                    case 1:
                        fileName = "CREP1.txt";
                        break;
                    case 2:
                        fileName = "CREP2.txt";
                        break;
                }

                fileBytes = (byte[])Session[sSFileBytes];
            }
            catch (Exception ex)
            {
                throw ex;
            }

            return File(fileBytes, System.Net.Mime.MediaTypeNames.Application.Octet, fileName);

        }
         
        public FileResult DownloadReportePagos()
        {

            string fileName = string.Empty;
            byte[] fileBytes = null;
            string sMascaraTiempo = "_yyyy_MM_dd_HH_mm_ss";
            try
            {
                fileName = "ReportesListaPagos" + DateTime.Now.ToString(sMascaraTiempo) + ".xls";
                //fileName = "AMORTIZACIONES_MASIVAS" + ".xls";
                fileBytes = (byte[])Session[sSFileBytesPagos];
            }
            catch (Exception ex)
            {
            throw ex;
            }

            return File(fileBytes, System.Net.Mime.MediaTypeNames.Application.Octet, fileName);

        }
         
        public ActionResult BitacoraCliente1()
        {
            BitacoraClienteModel BCModel = new BitacoraClienteModel();

            BCModel.cboTipoBusqueda = new List<ComboBE>();
            BCModel.cboTipoBusqueda.Add(new ComboBE() { sValue = "Todo", sDescript = "General" });
            BCModel.cboTipoBusqueda.Add(new ComboBE() { sValue = "Asesor", sDescript = "Cambio de asesor" });


            //RegistroVisitasModel MRegistroVisitas = new RegistroVisitasModel();

            BCModel.cboJefeComercial = ListarJefesComerciales();
            BCModel.cboJefeComercial.Add(new AgenteBE(0, "(Todos)"));
            BCModel.cboJefeComercial = BCModel.cboJefeComercial.OrderBy(o => o.NumAgente).ToList();

            BCModel.cboSupervisor = new List<ComboBE>();
            BCModel.cboAgencia = new List<ComboBE>();
            BCModel.cboAgente = new List<ComboBE>();

            int Rol = 0;
            RolUsuarioBE RolUsuario = new RolUsuarioBE();
      
            ViewBag.cboJefe = true;
            ViewBag.cboSupervisor = true;
            ViewBag.cboAgencia = true;
            ViewBag.cboAgente = true;

            BCModel.sJefeComercial = RolUsuario.nCodJefe.ToString();
            //BCModel.cboSupervisor = CargarSupervisores(BCModel.sJefeComercial);
            BCModel.sSupervisor = RolUsuario.nCodSupervisor.ToString();
 

            switch (Rol)
            {
                case 17:

                    ViewBag.cboJefe = false;
                    ViewBag.cboSupervisor = true;
                    ViewBag.cboAgencia = true;
                    ViewBag.cboAgente = true;

                    break;
                case 3:

                    ViewBag.cboJefe = false;
                    ViewBag.cboSupervisor = false;
                    ViewBag.cboAgencia = false;
                    ViewBag.cboAgente = false;

                    break;
                case 5:

                    ViewBag.cboJefe = false;
                    ViewBag.cboSupervisor = false;

                    break;
                default:

                    break;
            }

            
            return View(BCModel);
        }


        public ActionResult BitacoraCliente()
        {
            BitacoraClienteModel BCModel = new BitacoraClienteModel();

            // Llenado de la lista de tipo de búsqueda
            BCModel.cboTipoBusqueda = new List<ComboBE>
    {
        new ComboBE() { sValue = "Todo", sDescript = "General" },
        new ComboBE() { sValue = "Asesor", sDescript = "Cambio de asesor" }
    };

            // Llenado de la lista de Jefes Comerciales
            BCModel.cboJefeComercial = ListarJefesComerciales();
            if (BCModel.cboJefeComercial.Count == 0)
            {
                BCModel.cboJefeComercial.Add(new AgenteBE { NumAgente = 0, NomAgente = "(Todos)" });
            }
            BCModel.cboJefeComercial = BCModel.cboJefeComercial.OrderBy(o => o.NomAgente).ToList();

            // Inicialización de las otras listas en el modelo
            BCModel.cboSupervisor = new List<ComboBE>();
            BCModel.cboAgencia = new List<ComboBE>();
            BCModel.cboAgente = new List<ComboBE>();

            int Rol = 0;
            RolUsuarioBE RolUsuario = new RolUsuarioBE();

            // Inicializa ViewBags y valores del modelo
            ViewBag.cboJefe = true;
            ViewBag.cboSupervisor = true;
            ViewBag.cboAgencia = true;
            ViewBag.cboAgente = true;

            BCModel.sJefeComercial = RolUsuario.nCodJefe.ToString();
            BCModel.sSupervisor = RolUsuario.nCodSupervisor.ToString();

            // Configuración de los ViewBags basado en el Rol
            switch (Rol)
            {
                case 17:
                    ViewBag.cboJefe = false;
                    ViewBag.cboSupervisor = true;
                    ViewBag.cboAgencia = true;
                    ViewBag.cboAgente = true;
                    break;
                case 3:
                    ViewBag.cboJefe = false;
                    ViewBag.cboSupervisor = false;
                    ViewBag.cboAgencia = false;
                    ViewBag.cboAgente = false;
                    break;
                case 5:
                    ViewBag.cboJefe = false;
                    ViewBag.cboSupervisor = false;
                    break;
                default:
                    break;
            }

            return View(BCModel);
        }
         

        public List<AgenteBE> ListarJefesComerciales()
        {
            List<AgenteBE> obCol = new List<AgenteBE>();

            // Inicializa la clase DAL si es necesario
       

            using (SqlConnection con = new SqlConnection(System.Configuration.ConfigurationManager.ConnectionStrings["MiConexionDB"].ConnectionString))

            using (SqlCommand command = new SqlCommand("usp_fid_SEL_lista_jefes_comerciales", con))
            {
                command.CommandType = CommandType.StoredProcedure;
                try
                {
                    con.Open();
                    using (SqlDataReader dr = command.ExecuteReader())
                    {
                        if (dr != null && dr.HasRows)
                        {
                            while (dr.Read())
                            {
                                AgenteBE ob = new AgenteBE();
                                ob.NumAgente = dr.GetInt32(0);
                                ob.NomAgente = dr.GetString(2);
                                obCol.Add(ob);
                            }
                        }
                    }
                }
                catch (Exception ex)
                {
                    throw new Exception(ex.Message);
                }
                finally
                {
                    if (con.State == ConnectionState.Open)
                    {
                        con.Close();
                        con.Dispose();
                        command.Dispose();
                    }
                }
            }

            return obCol;
        }


    }
}


