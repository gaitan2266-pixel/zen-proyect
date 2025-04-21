import Domicilio from "src/clases/Domicilio";
import {
  ConnectionError,
  ValidationError,
} from "src/tools/Errors/ErrorHandling";

export const validateDomicilio = (Domicilio: any) => {
  if (!Domicilio.idDomicilio) {
    throw new ValidationError("IdDomicilio is required");
  }

  if (!Domicilio.idCliente) {
    throw new ValidationError("IdCliente is required");
  }

  if (!Domicilio.nombreCompleto) {
    throw new ValidationError("NombreCompleto is required");
  }

  if (!Domicilio.apellidoCompleto) {
    throw new ValidationError("ApellidoCompleto is required");
  }

  if (!Domicilio.fechaNacimiento) {
    throw new ValidationError("FechaNacimiento is required");
  }

  if (!Domicilio.idUsuario) {
    throw new ValidationError("IdUsuario is required");
  }
};


export const validateDomicilioRetryDatabase = ({
  idDomicilio,
  idCliente,
  nombreCompleto,
  apellidoCompleto,
  fechaNacimiento,
  idUsuario,
}: Domicilio) => {
  if (!idDomicilio) {
    throw new ValidationError("idDomicilio is required");
  }

  if (!idCliente) {
    throw new ValidationError("idCliente is required");
  }

  if (!nombreCompleto) {
    throw new ValidationError("nombreCompleto is required");
  }

  if (!apellidoCompleto) {
    throw new ValidationError("apellidoCompleto is required");
  }

  if (!fechaNacimiento) {
    throw new ValidationError("fechaNacimiento is required");
  }

  if (!idUsuario) {
    throw new ValidationError("idUsuario is required");
  }

  // Call the database to save the user
  try {
    // Save the user to the database
  } catch (e) {
    // Send original trace to our service
    throw new ConnectionError("database is not available");
  }
};




/* export const validateDomicilio = ({
  idDomicilio,
  idCliente,
  nombreCompleto,
  apellidoCompleto,
  fechaNacimiento,
  idUsuario,
}: Domicilio) => {
  if (!idDomicilio) {
    throw new ValidationError("idDomicilio is required");
  }

  if (!idCliente) {
    throw new ValidationError("idCliente is required");
  }

  if (!nombreCompleto) {
    throw new ValidationError("nombreCompleto is required");
  }

  if (!apellidoCompleto) {
    throw new ValidationError("apellidoCompleto is required");
  }

  if (!fechaNacimiento) {
    throw new ValidationError("fechaNacimiento is required");
  }

  if (!idUsuario) {
    throw new ValidationError("idUsuario is required");
  }
}; */
