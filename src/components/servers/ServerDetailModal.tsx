import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';
import { ChartWidget } from '../common/ChartWidget';
import {
  Server,
  Cpu,
  Database,
  HardDrive,
  Activity,
  RotateCw,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Globe,
  Terminal,
} from 'lucide-react';

export const ServerDetailModal: React.FC = () => {
  const {
    selectedServerForDetail,
    setSelectedServerForDetail,
    restartServer,
    removeServer,
    timeRange,
    setTimeRange,
  } = useApp();

  const [confirmRestart, setConfirmRestart] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [restarting, setRestarting] = useState(false);

  if (!selectedServerForDetail) return null;

  const server = selectedServerForDetail;
  const history = server.metricsHistory[timeRange];

  const handleRestart = () => {
    setRestarting(true);
    restartServer(server.id);
    setTimeout(() => {
      setRestarting(false);
      setConfirmRestart(false);
    }, 2500);
  };

  const handleDelete = () => {
    removeServer(server.id);
    setSelectedServerForDetail(null);
  };

  return (
    <Modal
      isOpen={!!selectedServerForDetail}
      onClose={() => setSelectedServerForDetail(null)}
      title={`Сервер: ${server.name}`}
      subtitle={`IP: ${server.ip} · ${server.region} · ${server.provider}`}
      maxWidth="3xl"
    >
      <div className="space-y-6">
        {/* Top Info Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#0d120f] border border-[#232f27] rounded-xl p-4 text-xs font-mono">
          <div>
            <span className="text-[#63736a] block text-[10px] uppercase font-sans">Статус</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span
                className={`w-2 h-2 rounded-full ${
                  server.status === 'online'
                    ? 'bg-[#20b76a]'
                    : server.status === 'warning'
                    ? 'bg-amber-400'
                    : 'bg-red-400'
                }`}
              />
              <span className="text-white font-medium capitalize">{server.status}</span>
            </div>
          </div>

          <div>
            <span className="text-[#63736a] block text-[10px] uppercase font-sans">Аптайм</span>
            <span className="text-white font-medium mt-0.5 block tabular-nums">
              {server.uptimeDays} днів
            </span>
          </div>

          <div>
            <span className="text-[#63736a] block text-[10px] uppercase font-sans">Конфігурація</span>
            <span className="text-white font-medium mt-0.5 block tabular-nums">
              {server.cpuCores} vCPU · {server.ramGb} GB RAM
            </span>
          </div>

          <div>
            <span className="text-[#63736a] block text-[10px] uppercase font-sans">Диск SSD</span>
            <span className="text-white font-medium mt-0.5 block tabular-nums">
              {server.diskGb} GB ({server.diskUsage}% used)
            </span>
          </div>
        </div>

        {/* System Telemetry Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ChartWidget
            title="Навантаження CPU"
            data={history}
            metricKey="cpu"
            unit="%"
            color="#20b76a"
            timeRange={timeRange}
            onTimeRangeChange={setTimeRange}
            height={150}
          />
          <ChartWidget
            title="Використання RAM"
            data={history}
            metricKey="ram"
            unit="%"
            color="#38bdf8"
            timeRange={timeRange}
            onTimeRangeChange={setTimeRange}
            height={150}
          />
        </div>

        {/* OS & Agent Details */}
        <div className="p-4 bg-[#0d120f] border border-[#232f27] rounded-xl text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[#63736a]">Операційна система</span>
            <span className="text-white font-mono">{server.os}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#63736a]">Версія ServerWatch Agent</span>
            <span className="text-[#20b76a] font-mono">v2.1.4 (Active daemon)</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#63736a]">Дата підключення</span>
            <span className="text-[#9eada4] font-mono">{server.createdAt}</span>
          </div>
        </div>

        {/* Danger Zone & Server Management Actions */}
        <div className="pt-2 border-t border-[#232f27] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {!confirmRestart ? (
              <button
                type="button"
                onClick={() => setConfirmRestart(true)}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-amber-300 hover:text-white bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-lg transition-colors cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Restart Server</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-xs text-amber-400">Перезавантажити?</span>
                <button
                  type="button"
                  onClick={handleRestart}
                  disabled={restarting}
                  className="px-2.5 py-1.5 text-xs font-semibold text-black bg-amber-400 hover:bg-amber-300 rounded transition-colors cursor-pointer"
                >
                  {restarting ? 'Перезапуск...' : 'Так, підтвердити'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmRestart(false)}
                  className="text-xs text-[#9eada4] hover:text-white"
                >
                  Скасувати
                </button>
              </div>
            )}

            {!confirmDelete ? (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-red-400 hover:text-white bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 rounded-lg transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove Server</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-xs text-red-400">Видалити?</span>
                <button
                  type="button"
                  onClick={handleDelete}
                  className="px-2.5 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-500 rounded transition-colors cursor-pointer"
                >
                  Так, видалити
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="text-xs text-[#9eada4] hover:text-white"
                >
                  Скасувати
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setSelectedServerForDetail(null)}
            className="px-4 py-2 text-xs font-medium text-white bg-[#1b231e] hover:bg-[#232f27] border border-[#232f27] rounded-lg transition-colors cursor-pointer"
          >
            Закрити
          </button>
        </div>
      </div>
    </Modal>
  );
};
