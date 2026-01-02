using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace WebCEBEC.Controllers
{
    public class UbigeoBE
    {
        #region Atributos de Clase

        private string mcodUbigeo;
        private string mdesCorta;
        private string mdesUbigeo;
        private string mdepartamento;
        private string mprovincia;
        private string mdistrito;
        //private RegionPerBE mcodRegion;

        #endregion

        #region Constructores

        public UbigeoBE()
        {
        }
        public UbigeoBE(UbigeoBE pUbigeo)
        {
            this.CodUbigeo = pUbigeo.CodUbigeo;
            this.Departamento = pUbigeo.Departamento;
            this.DesCorta = pUbigeo.DesCorta;
            this.DesUbigeo = pUbigeo.DesUbigeo;
            this.Distrito = pUbigeo.Distrito;
            this.Provincia = pUbigeo.Provincia;
        }
        public UbigeoBE(string codUbigeo)
        {
            mcodUbigeo = codUbigeo;
        }

        public UbigeoBE(string codUbigeo, string desUbigeo)
        {
            mcodUbigeo = codUbigeo.Trim();
            mdesUbigeo = desUbigeo;

        }
        public UbigeoBE(string codUbigeo, string Departamento, string Provi)
        {
            mcodUbigeo = codUbigeo.Trim();
            mdepartamento = Departamento.Trim();
            mprovincia = Provi.Trim();
        }

        public UbigeoBE(string codUbigeo, string Departamento, string Provi, string distrito)
        {
            mcodUbigeo = codUbigeo.Trim();
            mdepartamento = Departamento.Trim();
            mprovincia = Provi.Trim();
            mdistrito = distrito.Trim();
        }

        #endregion

        #region Propiedades Públicas

        public string CodUbigeo
        {
            get { return mcodUbigeo; }
            set { mcodUbigeo = value; }
        }

        public string DesCorta
        {
            get { return mdesCorta; }
            set { mdesCorta = value; }
        }
        public string DesUbigeo
        {
            get { return mdesUbigeo; }
            set { mdesUbigeo = value; }
        }
        public string Departamento
        {
            get { return mdepartamento; }
            set { mdepartamento = value; }
        }
        public string Provincia
        {
            get { return mprovincia; }
            set { mprovincia = value; }
        }
        public string Distrito
        {
            get { return mdistrito; }
            set { mdistrito = value; }
        }
        /*
        public RegionPerBE CodRegion
        {
            get { return mcodRegion; }
            set { this.mcodRegion = value; }
        }
        */
        #endregion
    }
}