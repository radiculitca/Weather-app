import React, { useState } from "react";
import { Input, Button, Typography, Space } from "antd";
import { SettingOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import { setSelectedCity } from "../Store/Slices/CitiesSlice";
import { SettingsModal } from "./settings";

const { Title } = Typography;

export const Navbar: React.FC = () => {
  const [value, setValue] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const dispatch = useDispatch();

  const search = () => {
    const city = value.trim() || "Саранск";
    dispatch(setSelectedCity(city));
  };

  return (
    <>
      <div
        style={{
          height: 64,
          display: "flex",
          alignItems: "center",
          padding: "0 24px",
          background: "#ffffff",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        }}
      >
        <div style={{ flex: 1 }}>
          <Title level={4} style={{ margin: 0 }}>
            🌤 Weather App
          </Title>
        </div>

        <div style={{ flex: 2, textAlign: "center" }}>
          <Space.Compact style={{ width: 320 }}>
            <Input
              placeholder="Введите город"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onPressEnter={search}
            />
            <Button type="primary" onClick={search}>
              Найти
            </Button>
          </Space.Compact>
        </div>

        <div style={{ flex: 1, textAlign: "right" }}>
          <SettingOutlined
            onClick={() => setSettingsOpen(true)}
            style={{
              fontSize: 22,
              cursor: "pointer",
              color: "#1890ff",
            }}
          />
        </div>
      </div>

      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
};
