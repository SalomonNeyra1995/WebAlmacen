using System;
using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace WebCEBEC.Controllers
{
    public class JubilareController : Controller
    {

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