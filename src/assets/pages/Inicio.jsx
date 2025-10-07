import React from "react";

export default function Inicio() {
  return (
    <div className="container mt-4">
      <div className="row mb-4">
        <div className="col text-center">
          <h1 className="display-5 fw-bold">Bienvenido al Panel de Productos</h1>
          <p className="lead text-muted">
            Aquí puedes gestionar los productos: agregar, modificar, eliminar y listar fácilmente.
          </p>
        </div>
      </div>

      {/* Tarjetas de navegación */}
      <div className="row g-4">
        <div className="col-md-3">
          <div className="card shadow-sm h-100">
            <div className="card-body text-center">
              <i className="bi bi-plus-circle-fill text-success fs-1"></i>
              <h5 className="card-title mt-3">Agregar Producto</h5>
              <p className="card-text">Añade nuevos productos al sistema.</p>
              <a href="/agregar-producto" className="btn btn-success">
                Ir
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm h-100">
            <div className="card-body text-center">
              <i className="bi bi-pencil-square text-primary fs-1"></i>
              <h5 className="card-title mt-3">Modificar Producto</h5>
              <p className="card-text">Edita la información de un producto.</p>
              <a href="/modificar-producto" className="btn btn-primary">
                Ir
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm h-100">
            <div className="card-body text-center">
              <i className="bi bi-trash-fill text-danger fs-1"></i>
              <h5 className="card-title mt-3">Eliminar Producto</h5>
              <p className="card-text">Borra productos que ya no necesites.</p>
              <a href="/eliminar-producto" className="btn btn-danger">
                Ir
              </a>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm h-100">
            <div className="card-body text-center">
              <i className="bi bi-list-ul text-warning fs-1"></i>
              <h5 className="card-title mt-3">Lista de Productos</h5>
              <p className="card-text">Consulta todos los productos registrados.</p>
              <a href="/listar-productos" className="btn btn-warning text-white">
                Ir
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
