using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace WebCEBEC.Controllers
{
    public class AgenteBE
    {
        #region Atributos de Clase

        private int mnumAgente;
        private string midentificacion;
        private string mnomAgente;
        private string mdesAgente;
        private string apaterno;
        private string amaterno;
        private string indvigencia;
        private AgenteBE mobSuper;
        private AgenciaBE mobAgencia;
        private TipoAgenteBE mobTipoAgente; //agregado por Felipe Ayala (FA) 10/10/2007 2:38 pm
        private UbigeoBE mnomUbigeo;//add FA
        private double mtotcic;
        private string mtelefono;//add FA
        private string mdireccion;//add FA
        private string memail;//add FA
        private bool mflag_top;//add FA
        private string mnomPersona;
        private string mCodDNI; //add MICH 
        private TipoDocumentoBE mTipoDocumento; //add Mich

        #endregion

        #region Constructores

        public AgenteBE() { }
        public AgenteBE(int numAgente, string nomAgente)
        {
            this.mnumAgente = numAgente;
            this.mnomAgente = nomAgente;
        }
        public AgenteBE(int numAgente, string nomAgente, TipoAgenteBE tipAgente, UbigeoBE NumUbigeo)
        {
            this.mnumAgente = numAgente;
            this.mnomAgente = nomAgente;
            this.mobTipoAgente = tipAgente;
            this.mnomUbigeo = NumUbigeo;
        }
        public AgenteBE(AgenteBE Agenc)
        {
            this.mobSuper = Agenc;
            this.NomAgente = Agenc.NomAgente;
            this.NumAgente = Agenc.NumAgente;
            this.NomPersona = Agenc.NomPersona;
            this.DesAgente = Agenc.DesAgente;
        }
        public AgenteBE(string identificacion, string nomAgente)
        {
            this.midentificacion = identificacion;
            this.mnomAgente = nomAgente;
        }
        public AgenteBE(int numAgente, string identificacion, string nomAgente)
        {
            this.mnumAgente = numAgente;
            this.midentificacion = identificacion;
            this.mnomAgente = nomAgente;
        }
        public AgenteBE(int numAgente, string identificacion, string nomAgente, string desAgente)
        {
            this.mnumAgente = numAgente;
            this.midentificacion = identificacion;
            this.mnomAgente = nomAgente;
            this.mdesAgente = desAgente;
        }
        public AgenteBE(TipoDocumentoBE TipoDoc)
        {
            this.mTipoDocumento = TipoDoc;
        }

        #endregion

        #region Propiedades Públicas

        public int NumAgente
        {
            get { return this.mnumAgente; }
            set { this.mnumAgente = value; }
        }
        public string Amaterno
        {
            get { return this.amaterno; }
            set { this.amaterno = value; }
        }
        public string Apaterno
        {
            get { return this.apaterno; }
            set { this.apaterno = value; }
        }
        public string IndVigencia
        {
            get { return this.indvigencia; }
            set { this.indvigencia = value; }
        }
        public string Identificacion
        {
            get { return this.midentificacion; }
            set { this.midentificacion = value; }
        }
        public string NomAgente
        {
            get { return this.mnomAgente; }
            set { this.mnomAgente = value; }
        }
        public string DesAgente
        {
            get { return this.mdesAgente; }
            set { this.mdesAgente = value; }
        }
        public AgenteBE Supervisor
        {
            get { return this.mobSuper; }
            set { this.mobSuper = value; }
        }
        public AgenciaBE Agencia
        {
            get { return this.mobAgencia; }
            set { this.mobAgencia = value; }
        }
        public TipoAgenteBE TipoAgente
        {
            get { return this.mobTipoAgente; }
            set { this.mobTipoAgente = value; }
        }
        public UbigeoBE Ubigeo
        {
            get { return this.mnomUbigeo; }
            set { this.mnomUbigeo = value; }
        }
        public string Telefono
        {
            get { return this.mtelefono; }
            set { this.mtelefono = value; }
        }
        public string Direccion
        {
            get { return this.mdireccion; }
            set { this.mdireccion = value; }
        }
        public string Email
        {
            get { return this.memail; }
            set { this.memail = value; }
        }
        public bool Top
        {
            get { return this.mflag_top; }
            set { this.mflag_top = value; }
        }
        public string NomPersona
        {
            get { return this.mnomPersona; }
            set { this.mnomPersona = value; }
        }
        public double TotalCic
        {
            get { return mtotcic; }
            set { mtotcic = value; }
        }
        public string DNI
        {
            get { return this.mCodDNI; }
            set { this.mCodDNI = value; }
        }
        public TipoDocumentoBE TipoDoc
        {
            get { return this.mTipoDocumento; }
            set { this.mTipoDocumento = value; }
        }

        #endregion
    }
}