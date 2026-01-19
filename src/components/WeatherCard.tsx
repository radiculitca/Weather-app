import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../Store/store";
import { useGetWeatherByCityQuery } from "../weatherApi/weatherApi";
import {
  Card,
  Typography,
  Spin,
  Row,
  Col,
  Image,
  Space,
  List,
} from "antd";
import { Navbar } from "./Navbar";

const { Title, Text } = Typography;

export const WeatherCard: React.FC = () => {
  const { isCelsius, isKmPerHour, isMbar } = useSelector(
    (state: RootState) => state.measurement
  );

  const selectedCity = useSelector(
    (state: RootState) => state.cities.selectedCity
  );

  const { data, error, isLoading } = useGetWeatherByCityQuery(
    selectedCity || "Саранск"
  );

  const convertTemperature = (temp: number) =>
    isCelsius ? temp : temp * 1.8 + 32;

  const convertWindSpeed = (mph: number) => {
    const kmh = mph * 1.60934;
    return isKmPerHour ? kmh : kmh / 3.6;
  };

  const convertPressure = (p: number) =>
    isMbar ? p * 0.7501 : p;

  if (isLoading)
    return (
      <>
        <Navbar />
        <div style={{ padding: 80, textAlign: "center" }}>
          <Spin size="large" />
        </div>
      </>
    );

  if (error)
    return (
      <>
        <Navbar />
        <div style={{ padding: 40 }}>
          <Text type="danger">Ошибка загрузки погоды</Text>
        </div>
      </>
    );

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "calc(100vh - 64px)",
          background: "linear-gradient(180deg, #eef2f7, #dfe7ef)",
          padding: 40,
        }}
      >
        {data && (
          <Card
            style={{
              maxWidth: 900,
              margin: "0 auto",
              borderRadius: 20,
              boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
            }}
          >
          <Space direction="vertical" size={24} style={{ width: "100%" }}>
            <div style={{ textAlign: "center" }}>
              <Title level={2} style={{ marginBottom: 0 }}>
                {data.location.name}
              </Title>
              <Text type="secondary">
                {data.location.localtime}
              </Text>
            </div>

            <Row align="middle" justify="space-around">
              <Col style={{ textAlign: "center" }}>
                <Image
                  src={data.current.condition.icon}
                  preview={false}
                />
                <Text>{data.current.condition.text}</Text>
              </Col>
              <Col>
                <Title level={1}>
                  {convertTemperature(
                    data.current.temp_c
                  ).toFixed(1)}
                  °{isCelsius ? "C" : "F"}
                </Title>
              </Col>
            </Row>

            <Row gutter={16}>
              <Col span={8}>
                <Card
                  bordered={false}
                  style={{
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    borderRadius: 12,
                    color: "#fff"
                  }}
                >
                  <Text style={{ color: "rgba(255,255,255,0.8)", display: "block", marginBottom: 8 }}>Ветер</Text>
                  <div style={{ fontSize: 20, fontWeight: "bold", color: "#fff" }}>
                    {convertWindSpeed(
                      data.current.wind_mph
                    ).toFixed(1)}{" "}
                    {isKmPerHour ? "км/ч" : "м/с"}
                  </div>
                </Card>
              </Col>
              <Col span={8}>
                <Card
                  bordered={false}
                  style={{
                    background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
                    borderRadius: 12,
                    color: "#fff"
                  }}
                >
                  <Text style={{ color: "rgba(255,255,255,0.8)", display: "block", marginBottom: 8 }}>Давление</Text>
                  <div style={{ fontSize: 20, fontWeight: "bold", color: "#fff" }}>
                    {convertPressure(
                      data.current.pressure_mb
                    ).toFixed(1)}{" "}
                    {isMbar ? "мм рт.ст" : "гПа"}
                  </div>
                </Card>
              </Col>
              <Col span={8}>
                <Card
                  bordered={false}
                  style={{
                    background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
                    borderRadius: 12,
                    color: "#fff"
                  }}
                >
                  <Text style={{ color: "rgba(255,255,255,0.8)", display: "block", marginBottom: 8 }}>Влажность</Text>
                  <div style={{ fontSize: 20, fontWeight: "bold", color: "#fff" }}>
                    {data.current.humidity}%
                  </div>
                </Card>
              </Col>
            </Row>

            <Card title="Прогноз на 3 дня" bordered={false}>
              <List
                dataSource={data.forecast.forecastday}
                renderItem={(item) => (
                  <List.Item>
                    <Row
                      align="middle"
                      style={{ width: "100%" }}
                      gutter={16}
                    >
                      <Col span={8}>
                        {(() => {
                          const date = new Date(item.date);
                          const dayOfWeek = date.toLocaleDateString("ru", { weekday: "long" });
                          const dayNumber = date.getDay(); // 0 = воскресенье, 6 = суббота
                          const isWeekend = dayNumber === 0 || dayNumber === 6;
                          const capitalizedDay = dayOfWeek.charAt(0).toUpperCase() + dayOfWeek.slice(1);
                          return (
                            <Text style={{
                              fontWeight: "bold",
                              fontSize: 16,
                              color: isWeekend ? "#ff4d4f" : "inherit"
                            }}>
                              {capitalizedDay}
                            </Text>
                          );
                        })()}
                      </Col>
                      <Col span={8} style={{ textAlign: "center" }}>
                        <Text style={{ fontSize: 16, fontWeight: 500 }}>
                          {convertTemperature(
                            item.day.avgtemp_c
                          ).toFixed(1)}
                          °{isCelsius ? "C" : "F"}
                        </Text>
                      </Col>
                      <Col span={8} style={{ textAlign: "right" }}>
                        <Image
                          src={item.day.condition.icon}
                          preview={false}
                        />
                      </Col>
                    </Row>
                  </List.Item>
                )}
              />
            </Card>
          </Space>
        </Card>
     )}
     </div>
   </>
 );
 };
 
 export default WeatherCard;
