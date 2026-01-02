using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace WebCEBEC.Controllers
{
    public class AgenciaBE
    {
        #region Miembros Privados
        private int mcodAgencia;
        private string mnomAgencia;
        private string mnomAgeCod;
        private string mdireccionAgencia;
        private string mtelefonoAgencia;
        private string mubigeoAgencia;
        private string mindvigencia; //Agregado por FA
        private string mfax;//agregado por FA
        private AgenteBE mAgente;//agregado por FA
        private double mtotcic;
        #endregion
        #region Constructores
        public AgenciaBE()
        {
        }
        public AgenciaBE(AgenciaBE paAgencia)
        {
            this.CodAgencia = paAgencia.CodAgencia;
            this.NomAgencia = paAgencia.NomAgencia;
            mAgente = paAgencia.Agente;
        }
        public AgenciaBE(int codAgencia)
        {
            mcodAgencia = codAgencia;
        }
        public AgenciaBE(int codAgencia, string nomAgencia)
        {
            mcodAgencia = codAgencia;
            mnomAgencia = nomAgencia;
        }
        public AgenciaBE(int codAgencia, string nomAgencia, string nomAgenciaCod)
        {
            mcodAgencia = codAgencia;
            mnomAgencia = nomAgencia;
            mnomAgeCod = nomAgenciaCod;
        }
        public AgenciaBE(string telefono, string ubigeo, string direccion, int codagencia)
        {
            this.mdireccionAgencia = direccion;
            this.mubigeoAgencia = ubigeo;
            this.mtelefonoAgencia = telefono;
            this.mcodAgencia = codagencia;
        }
        #endregion
        #region Propiedades
        public int CodAgencia
        {
            get { return this.mcodAgencia; }
            set { this.mcodAgencia = value; }
        }
        public string NomAgencia
        {
            get { return this.mnomAgencia; }
            set { this.mnomAgencia = value; }
        }
        public string NomAgenCodigo
        {
            get { return this.mnomAgeCod; }
            set { this.mnomAgeCod = value; }
        }
        public string DirAgencia
        {
            get { return this.mdireccionAgencia; }
            set { this.mdireccionAgencia = value; }
        }
        public string Telefono
        {
            get { return this.mtelefonoAgencia; }
            set { this.mtelefonoAgencia = value; }
        }
        public string UbigeoAgencia
        {
            get { return this.mubigeoAgencia; }
            set { this.mubigeoAgencia = value; }
        }
        public double TotalCic
        {
            get { return mtotcic; }
            set { mtotcic = value; }
        }
        public string IndVigencia
        {
            //Agregado por FA
            get { return this.mindvigencia; }
            set { this.mindvigencia = value; }
        }
        public string Fax
        {
            //Agregado por FA
            get { return this.mfax; }
            set { this.mfax = value; }
        }
        public AgenteBE Agente
        {
            //Agregado por FA
            get { return this.mAgente; }
            set { this.mAgente = value; }
        }
        #endregion
    }
}