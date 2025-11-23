import { useParams } from "react-router-dom";

export default function ObjectDetail() {
  const { id } = useParams();
  return <h1>Detalle del objeto {id}</h1>;
}