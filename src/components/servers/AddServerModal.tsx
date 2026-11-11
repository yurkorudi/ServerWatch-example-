import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';
import {
  Terminal,
  Copy,
  CheckCircle2,
  Server,
  AlertCircle,
  Cpu,
  Database,
  Globe,
} from 'lucide-react';

export const AddServerModal: React.FC = () => {
  const { addServerModalOpen, setAddServerModalOpen, addServer } = useApp();

  const [serverName, setServerName] = useState('');
  const [ipAddress, setIpAddress] = useState('');
  const [region, setRegion] = useState('Frankfurt (FRA1)');
  const [os, setOs] = useState('Ubuntu 24.04 LTS (x86_64)');
  const [copiedCommand, setCopiedCommand] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [verifying, setVerifying] = useState(false);
  const [connectionSuccess, setConnectionSuccess] = useState(false);

  const installCommand = `curl -sSL https://agent.serverwatch.io/install.sh | SW_TOKEN=sw_agt_${Math.random().toString(36).substring(2, 12)} bash`;

  const handleCopy = () => {
    navigator.clipboard.writeText(installCommand);
    setCopiedCommand(true);
    setTimeout(() => setCopiedCommand(false), 2000);
  };

  const handleSimulateAgentConnection = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setConnectionSuccess(true);
      const created = addServer({
        name: serverName || `server-${Math.floor(Math.random() * 900 + 100)}`,
        ip: ipAddress || `188.166.${Math.floor(Math.random() * 200)}.${Math.floor(Math.random() * 200)}`,
        region,
        os,
        provider: 'Custom Server',
        cpuCores: 2,
        ramGb: 4,
        diskGb: 80,
      });

      setTimeout(() => {
        setAddServerModalOpen(false);
        setStep(1);
        setConnectionSuccess(false);
        setServerName('');
        setIpAddress('');
      }, 1500);
    }, 1800);
  };

  return (
    <Modal
      isOpen={addServerModalOpen}
      onClose={() => setAddServerModalOpen(false)}
      title="Підключення сервера до ServerWatch"
      subtitle="Встановіть легкий агент моніторингу за допомогою однієї команди у SSH-терміналі"
      maxWidth="lg"
    >
      <div className="space-y-5">
        {connectionSuccess ? (
          <div className="p-6 bg-[#20b76a]/15 border border-[#20b76a]/30 rounded-xl text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-[#20b76a] mx-auto" />
            <h3 className="text-base font-semibold text-white">
              Сервер успішно підключено!
            </h3>
            <p className="text-xs text-[#9eada4]">
              Агент моніторингу активний. Телеметрія CPU, пам'яті та дисків надходить у реальному часі.
            </p>
          </div>
        ) : (
          <>
            {/* Step Indicators */}
            <div className="flex items-center justify-between text-xs font-medium pb-3 border-b border-[#232f27]">
              <span className={step === 1 ? 'text-[#20b76a]' : 'text-white'}>
                1. Параметри сервера
              </span>
              <span className="text-[#63736a]">→</span>
              <span className={step === 2 ? 'text-[#20b76a]' : 'text-[#63736a]'}>
                2. Виконання SSH-команди агента
              </span>
            </div>

            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#9eada4] mb-1.5">
                    Назва сервера (Hostname / Alias)
                  </label>
                  <input
                    type="text"
                    value={serverName}
                    onChange={(e) => setServerName(e.target.value)}
                    placeholder="e.g. backend-api-node-01"
                    className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg px-3 py-2 text-xs text-white placeholder-[#63736a] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#9eada4] mb-1.5">
                      IP-адреса сервера
                    </label>
                    <input
                      type="text"
                      value={ipAddress}
                      onChange={(e) => setIpAddress(e.target.value)}
                      placeholder="e.g. 194.168.12.90"
                      className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg px-3 py-2 text-xs text-white placeholder-[#63736a] focus:outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#9eada4] mb-1.5">
                      Регіон розташування
                    </label>
                    <select
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                    >
                      <option value="Frankfurt (FRA1)">Frankfurt (FRA1)</option>
                      <option value="Amsterdam (AMS3)">Amsterdam (AMS3)</option>
                      <option value="London (LON1)">London (LON1)</option>
                      <option value="Warsaw (WAW1)">Warsaw (WAW1)</option>
                      <option value="New York (NYC1)">New York (NYC1)</option>
                      <option value="Singapore (SGP1)">Singapore (SGP1)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#9eada4] mb-1.5">
                    Операційна система
                  </label>
                  <select
                    value={os}
                    onChange={(e) => setOs(e.target.value)}
                    className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                  >
                    <option value="Ubuntu 24.04 LTS (x86_64)">Ubuntu 24.04 LTS (x86_64)</option>
                    <option value="Ubuntu 22.04 LTS (x86_64)">Ubuntu 22.04 LTS (x86_64)</option>
                    <option value="Debian 12 Bookworm">Debian 12 Bookworm</option>
                    <option value="Debian 11 Bullseye">Debian 11 Bullseye</option>
                  </select>
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setAddServerModalOpen(false)}
                    className="px-4 py-2 text-xs font-medium text-[#9eada4] hover:text-white bg-[#1b231e] rounded-lg transition-colors cursor-pointer"
                  >
                    Скасувати
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-4 py-2 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer"
                  >
                    Продовжити →
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="text-xs text-[#9eada4] leading-relaxed">
                  Підключіться до вашого сервера через SSH під користувачем <code className="text-white bg-[#0d120f] px-1.5 py-0.5 rounded font-mono">root</code> або з <code className="text-white bg-[#0d120f] px-1.5 py-0.5 rounded font-mono">sudo</code> та виконайте команду:
                </div>

                {/* Command Box */}
                <div className="relative bg-[#080a09] border border-[#232f27] rounded-lg p-3.5 font-mono text-xs text-[#20b76a] break-all select-all flex items-start justify-between gap-3">
                  <code>{installCommand}</code>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="p-1.5 bg-[#151b17] hover:bg-[#1b231e] text-[#9eada4] hover:text-white rounded border border-[#232f27] shrink-0 transition-colors cursor-pointer"
                    title="Скопіювати команду"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                {copiedCommand && (
                  <div className="text-[11px] text-[#20b76a] font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Команду скопійовано в буфер обміну!</span>
                  </div>
                )}

                <div className="p-3 bg-[#0d120f] border border-[#232f27] rounded-lg text-xs space-y-1.5 text-[#9eada4]">
                  <div className="text-white font-medium flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-[#20b76a]" />
                    <span>Що робить агент ServerWatch?</span>
                  </div>
                  <p className="text-[11px] text-[#63736a] leading-relaxed">
                    Агент споживає менше 15 МБ RAM, збирає системні метрики (CPU, RAM, Disk, Traffic) та налаштовує безпечний вебхук для швидкого деплою без передачі ваших SSH-ключів.
                  </p>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-4 py-2 text-xs font-medium text-[#9eada4] hover:text-white bg-[#1b231e] rounded-lg transition-colors cursor-pointer"
                  >
                    ← Назад
                  </button>
                  <button
                    type="button"
                    onClick={handleSimulateAgentConnection}
                    disabled={verifying}
                    className="flex-1 py-2 px-4 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    {verifying ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        <span>Очікування пінг-відповіді агента...</span>
                      </>
                    ) : (
                      <span>Перевірити з'єднання та завершити</span>
                    )}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </Modal>
  );
};
