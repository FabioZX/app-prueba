import { useEffect, useState } from "react";
import api from "./services/api";

import {
  Container,
  Title,
  Card,
  Table,
  Text,
  Space,
  Accordion,
  Box
} from "@mantine/core";

function App() {
  const [contribuyentes, setContribuyentes] = useState([]);
  const [comprobantesPorRnc, setComprobantesPorRnc] = useState({});

  useEffect(() => {
    cargarContribuyentes();
  }, []);

  const cargarContribuyentes = async () => {
    try {
      const response = await api.get("/Contribuyentes");
      setContribuyentes(response.data);
    } catch (error) {
      console.error(error);
      alert("Error cargando contribuyentes");
    }
  };

  const manejarCambioAccordion = async (rnc) => {
    if (!rnc || comprobantesPorRnc[rnc]) return;

    try {
      const response = await api.get(`/Contribuyentes/${rnc}/comprobantes`);
      setComprobantesPorRnc((prev) => ({
        ...prev,
        [rnc]: response.data,
      }));
    } catch (error) {
      console.error(error);
      alert("Error cargando comprobantes");
    }
  };

  return (
    <Container size="lg" mt="xl">
      <Title order={1} mb="lg">
        DGII - Consulta de Contribuyentes
      </Title>

      <Card shadow="sm" padding="lg" radius="md" withBorder>
        <Accordion variant="separated" onChange={manejarCambioAccordion}>
          <Table style={{ tableLayout: "fixed", width: "100%" }}>
            <Table.Thead>
              <Table.Tr>
                <Table.Th style={{ width: "20%" }}>RNC/Cédula</Table.Th>
                <Table.Th style={{ width: "35%" }}>Nombre</Table.Th>
                <Table.Th style={{ width: "25%" }}>Tipo</Table.Th>
                <Table.Th style={{ width: "15%" }}>Estatus</Table.Th>
                <Table.Th style={{ width: "5%" }}></Table.Th>
              </Table.Tr>
            </Table.Thead>

            <Table.Tbody>
              {contribuyentes.map((c) => {
                const detalle = comprobantesPorRnc[c.rncCedula];

                return (
                  <tr key={c.rncCedula} style={{ display: "table-row" }}>
                    <td colSpan={5} style={{ padding: 0 }}>
                      <Accordion.Item value={c.rncCedula} style={{ border: "none" }}>
                        <Accordion.Control style={{ padding: "12px 16px" }}>
                          <div style={{ display: "flex", width: "100%", alignItems: "center" }}>
                            <div style={{ width: "21%" }}><Text size="sm">{c.rncCedula}</Text></div>
                            <div style={{ width: "36.8%" }}><Text size="sm" fw={500}>{c.nombre}</Text></div>
                            <div style={{ width: "26.3%" }}><Text size="sm">{c.tipo}</Text></div>
                            <div style={{ width: "15.9%" }}><Text size="sm">{c.estatus}</Text></div>
                          </div>
                        </Accordion.Control>

                        <Accordion.Panel>
                          <Box p="md" bg="var(--mantine-color-gray-0)">
                            <Title order={3} size="h4" mb="md">
                              Comprobantes
                            </Title>

                            {detalle ? (
                              <>
                                <Table striped highlightOnHover withTableBorder>
                                  <Table.Thead>
                                    <Table.Tr>
                                      <Table.Th style={{ textAlign: "center" }}>NCF</Table.Th>
                                      <Table.Th style={{ textAlign: "center" }}>Monto</Table.Th>
                                      <Table.Th style={{ textAlign: "center" }}>ITBIS</Table.Th>
                                    </Table.Tr>
                                  </Table.Thead>

                                  <Table.Tbody>
                                    {detalle.comprobantes?.map((comp) => (
                                      <Table.Tr key={comp.id}>
                                        <Table.Td>{comp.ncf}</Table.Td>
                                        <Table.Td style={{ textAlign: "center" }}>
                                          RD$ {Number(comp.monto).toFixed(2)}
                                        </Table.Td>
                                        <Table.Td style={{ textAlign: "center" }}>
                                          RD$ {Number(comp.itbiS18).toFixed(2)}
                                        </Table.Td>
                                      </Table.Tr>
                                    ))}
                                  </Table.Tbody>
                                </Table>

                                <Space h="md" />

                                <Text fw={700} size="md" c="#008753" ta="right">
                                  Total ITBIS: RD$ {Number(detalle.totalITBIS).toFixed(2)}
                                </Text>
                              </>
                            ) : (
                              <Text size="sm" c="dimmed" ta="center">Cargando comprobantes...</Text>
                            )}
                          </Box>
                        </Accordion.Panel>
                      </Accordion.Item>
                    </td>
                  </tr>
                );
              })}
            </Table.Tbody>
          </Table>
        </Accordion>
      </Card>
    </Container>
  );
}

export default App;
