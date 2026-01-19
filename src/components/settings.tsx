import React from "react";
import { Modal, Switch, Typography, Space, Divider } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../Store/store";
import {
  setIsCelsius,
  setIsKmPerHour,
  setIsMbar,
} from "../Store/Slices/MeasurementSlice";

const { Text } = Typography;

type Props = {
  open: boolean;
  onClose: () => void;
};

export const SettingsModal: React.FC<Props> = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const { isCelsius, isKmPerHour, isMbar } = useSelector(
    (state: RootState) => state.measurement
  );

  const rowStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    maxWidth: 360,
    margin: "0 auto",
  };

  return (
    <Modal
      title="Настройки отображения"
      open={open}
      onCancel={onClose}
      footer={null}
      centered
    >
      <Space direction="vertical" size={24} style={{ width: "100%" }}>
        <div style={rowStyle}>
          <Text strong>Температура</Text>
          <Switch
            checked={isCelsius}
            checkedChildren="°C"
            unCheckedChildren="°F"
            onChange={(v) => dispatch(setIsCelsius(v))}
          />
        </div>

        <Divider style={{ margin: 0 }} />

        <div style={rowStyle}>
          <Text strong>Скорость ветра</Text>
          <Switch
            checked={isKmPerHour}
            checkedChildren="км/ч"
            unCheckedChildren="м/с"
            onChange={(v) => dispatch(setIsKmPerHour(v))}
          />
        </div>

        <Divider style={{ margin: 0 }} />

        <div style={rowStyle}>
          <Text strong>Давление</Text>
          <Switch
            checked={isMbar}
            checkedChildren="мм рт.ст"
            unCheckedChildren="гПа"
            onChange={(v) => dispatch(setIsMbar(v))}
          />
        </div>
      </Space>
    </Modal>
  );
};
