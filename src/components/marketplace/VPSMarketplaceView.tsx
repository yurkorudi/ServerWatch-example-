import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';
import { VPSPlan } from '../../types';
import {
  ShoppingBag,
  Server,
  Cpu,
  Database,
  Globe,
  HardDrive,
  CheckCircle2,
  Rocket,
  ShieldCheck,
  CreditCard,
  Lock,
} from 'lucide-react';

export const VPSMarketplaceView: React.FC = () => {
  const { vpsPlans, provisionVPS, setActiveView, setSelectedServerForDetail } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<'all' | 'Standard' | 'CPU-Optimized' | 'Memory-Optimized'>('all');
  const [selectedPlan, setSelectedPlan] = useState<VPSPlan | null>(null);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);

  // Configuration options for checkout
  const [region, setRegion] = useState('Frankfurt (FRA1)');
  const [os, setOs] = useState('Ubuntu 24.04 LTS (x86_64)');
  const [hostname, setHostname] = useState('');
  const [provisioning, setProvisioning] = useState(false);
  const [provisionProgress, setProvisionProgress] = useState(0);
  const [provisionStepLabel, setProvisionStepLabel] = useState('');
  const [provisionSuccess, setProvisionSuccess] = useState(false);

  const filteredPlans = vpsPlans.filter((p) => {
    if (selectedCategory === 'all') return true;
    return p.category === selectedCategory;
  });

  const handleStartPurchase = (plan: VPSPlan) => {
    setSelectedPlan(plan);
    setHostname(`${plan.name.toLowerCase().replace(/\s+/g, '-')}-core`);
    setCheckoutModalOpen(true);
    setProvisionSuccess(false);
    setProvisioning(false);
    setProvisionProgress(0);
  };

  const handleConfirmOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;

    setProvisioning(true);
    setProvisionProgress(15);
    setProvisionStepLabel('Запит ресурсів у DigitalOcean API...');

    setTimeout(() => {
      setProvisionProgress(45);
      setProvisionStepLabel('Виділення публічної IPv4 адреси та дискового масиву...');
    }, 900);

    setTimeout(() => {
      setProvisionProgress(75);
      setProvisionStepLabel('Розгортання образу Ubuntu 24.04 LTS та ServerWatch Agent...');
    }, 1800);

    setTimeout(async () => {
      setProvisionProgress(100);
      setProvisionStepLabel('Сервер активовано! Підключення завершено.');

      const created = await provisionVPS({
        plan: selectedPlan,
        region,
        os,
        hostname: hostname || `${selectedPlan.name.toLowerCase()}-node`,
      });

      setProvisioning(false);
      setProvisionSuccess(true);

      setTimeout(() => {
        setCheckoutModalOpen(false);
        setActiveView('servers');
        setSelectedServerForDetail(created);
      }, 1800);
    }, 2800);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#20b76a]">
              Infrastructure On-Demand
            </span>
            <span className="text-[#63736a]">·</span>
            <span className="text-xs text-[#9eada4]">DigitalOcean Cloud Partner</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Маркетплейс хмарних серверів (VPS Marketplace)
          </h1>
          <p className="text-xs sm:text-sm text-[#9eada4] mt-1">
            Обирайте високошвидкісні VPS з передвстановленим агентом ServerWatch та миттєвим розгортанням
          </p>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-3 flex items-center justify-between gap-3 overflow-x-auto">
        <div className="flex items-center gap-1 bg-[#0d120f] border border-[#232f27] rounded-lg p-0.5 text-xs">
          {[
            { id: 'all', label: 'Всі конфігурації' },
            { id: 'Standard', label: 'Standard Droplets' },
            { id: 'CPU-Optimized', label: 'CPU-Optimized' },
            { id: 'Memory-Optimized', label: 'Memory-Optimized' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-3 py-1.5 rounded whitespace-nowrap font-medium transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#20b76a] text-black font-semibold'
                  : 'text-[#9eada4] hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs text-[#63736a]">
          <Globe className="w-3.5 h-3.5 text-[#20b76a]" />
          <span>Динамічні тарифи DigitalOcean</span>
        </div>
      </div>

      {/* Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPlans.map((plan) => (
          <div
            key={plan.id}
            className={`bg-[#151b17] border rounded-xl p-5 sm:p-6 flex flex-col justify-between transition-all hover:border-[#20b76a]/60 space-y-4 ${
              plan.popular ? 'border-[#20b76a]/40 bg-[#20b76a]/5 relative' : 'border-[#232f27]'
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3 right-5 text-[10px] font-mono uppercase font-bold text-black bg-[#20b76a] px-2.5 py-0.5 rounded-full shadow">
                Popular Choice
              </span>
            )}

            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#63736a]">{plan.category}</span>
                <span className="text-xs text-[#20b76a] font-mono">DigitalOcean</span>
              </div>
              <h3 className="text-lg font-bold text-white mt-1">{plan.name}</h3>

              <div className="text-2xl font-bold font-mono text-white mt-2">
                ${plan.priceMonthly}
                <span className="text-xs text-[#63736a] font-normal"> / місяць</span>
              </div>

              {/* Hardware specifications */}
              <div className="mt-4 pt-4 border-t border-[#232f27] space-y-2 text-xs font-mono text-[#9eada4]">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-[#20b76a]" />
                    <span>Процесор:</span>
                  </span>
                  <span className="text-white font-medium">{plan.vcpu} vCPU</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-sky-400" />
                    <span>Оперативна пам'ять:</span>
                  </span>
                  <span className="text-white font-medium">{plan.ramGb} GB RAM</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <HardDrive className="w-3.5 h-3.5 text-emerald-400" />
                    <span>NVMe SSD диск:</span>
                  </span>
                  <span className="text-white font-medium">{plan.ssdGb} GB Storage</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#63736a]" />
                    <span>Трафік:</span>
                  </span>
                  <span className="text-white font-medium">{plan.bandwidthTb} TB Transfer</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleStartPurchase(plan)}
              className="w-full py-2.5 px-4 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer shadow-md flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Оформити сервер (${plan.priceMonthly}/mo)</span>
            </button>
          </div>
        ))}
      </div>

      {/* DigitalOcean Checkout Modal */}
      {selectedPlan && (
        <Modal
          isOpen={checkoutModalOpen}
          onClose={() => !provisioning && setCheckoutModalOpen(false)}
          title={`Оформлення VPS: ${selectedPlan.name}`}
          subtitle={`Конфігурація: ${selectedPlan.vcpu} vCPU · ${selectedPlan.ramGb}GB RAM · ${selectedPlan.ssdGb}GB SSD`}
          maxWidth="lg"
        >
          <div className="space-y-5">
            {provisionSuccess ? (
              <div className="p-6 bg-[#20b76a]/15 border border-[#20b76a]/30 rounded-xl text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#20b76a] mx-auto" />
                <h3 className="text-base font-bold text-white">Сервер успішно активовано!</h3>
                <p className="text-xs text-[#9eada4]">
                  Сервер <strong>{hostname}</strong> додано у розділ <strong>My Servers</strong>. Ви можете миттєво розгортати на нього проєкти.
                </p>
              </div>
            ) : provisioning ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full border-3 border-[#20b76a] border-t-transparent animate-spin mx-auto" />
                <div className="text-sm font-semibold text-white">Створення віртуального сервера...</div>
                <p className="text-xs text-[#9eada4] font-mono">{provisionStepLabel}</p>

                {/* Progress bar */}
                <div className="w-full bg-[#080a09] rounded-full h-2 overflow-hidden border border-[#232f27]">
                  <div
                    className="h-full bg-[#20b76a] transition-all duration-300"
                    style={{ width: `${provisionProgress}%` }}
                  />
                </div>
              </div>
            ) : (
              <form onSubmit={handleConfirmOrder} className="space-y-4">
                {/* Region selection */}
                <div>
                  <label className="block text-xs font-medium text-[#9eada4] mb-1.5">
                    Регіон розміщення дата-центру
                  </label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                  >
                    <option value="Frankfurt (FRA1)">Німеччина — Frankfurt (FRA1)</option>
                    <option value="Amsterdam (AMS3)">Нідерланди — Amsterdam (AMS3)</option>
                    <option value="London (LON1)">Велика Британія — London (LON1)</option>
                    <option value="Warsaw (WAW1)">Польща — Warsaw (WAW1)</option>
                    <option value="New York (NYC1)">США — New York (NYC1)</option>
                    <option value="Singapore (SGP1)">Сінгапур — Singapore (SGP1)</option>
                  </select>
                </div>

                {/* Hostname */}
                <div>
                  <label className="block text-xs font-medium text-[#9eada4] mb-1.5">
                    Ім'я сервера (Hostname)
                  </label>
                  <input
                    type="text"
                    required
                    value={hostname}
                    onChange={(e) => setHostname(e.target.value)}
                    placeholder="my-production-server"
                    className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none"
                  />
                </div>

                {/* OS notice */}
                <div className="p-3 bg-[#0d120f] border border-[#232f27] rounded-lg flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[#63736a] block text-[10px]">Операційна система:</span>
                    <span className="text-white font-semibold">Ubuntu 24.04 LTS (x86_64)</span>
                  </div>
                  <span className="text-[#20b76a] font-mono text-[10px]">Рекомендовано</span>
                </div>

                {/* Order Summary */}
                <div className="p-4 bg-[#0d120f] border border-[#232f27] rounded-xl space-y-2 text-xs">
                  <div className="flex justify-between text-[#9eada4]">
                    <span>Вартість оренди DigitalOcean:</span>
                    <span className="text-white font-mono">${selectedPlan.priceMonthly}.00 / mo</span>
                  </div>
                  <div className="flex justify-between text-[#9eada4]">
                    <span>Встановлення ServerWatch Agent:</span>
                    <span className="text-[#20b76a] font-mono">Безкоштовно ($0.00)</span>
                  </div>
                  <div className="pt-2 border-t border-[#232f27] flex justify-between text-sm font-bold text-white">
                    <span>Разом до сплати:</span>
                    <span className="text-[#20b76a] font-mono">${selectedPlan.priceMonthly}.00</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setCheckoutModalOpen(false)}
                    className="flex-1 py-2 text-xs font-medium text-[#9eada4] hover:text-white bg-[#1b231e] rounded-lg transition-colors cursor-pointer"
                  >
                    Скасувати
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer shadow-md"
                  >
                    Підтвердити та запустити VPS
                  </button>
                </div>
              </form>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
};
