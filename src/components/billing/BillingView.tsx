import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../common/Modal';
import {
  CreditCard,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  FileText,
  Clock,
  ExternalLink,
  Lock,
} from 'lucide-react';

export const BillingView: React.FC = () => {
  const {
    user,
    setUser,
    invoices,
    liqpayModalOpen,
    setLiqpayModalOpen,
    processLiqPayPayment,
    cancelSubscription,
  } = useApp();

  const [paymentStep, setPaymentStep] = useState<'checkout' | 'processing' | 'success' | 'failed'>('checkout');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('789');
  const [confirmCancel, setConfirmCancel] = useState(false);

  const handleStartUpgrade = () => {
    setPaymentStep('checkout');
    setLiqpayModalOpen(true);
  };

  const handleLiqPaySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentStep('processing');
    try {
      const ok = await processLiqPayPayment('developer');
      if (ok) {
        setPaymentStep('success');
        setTimeout(() => {
          setLiqpayModalOpen(false);
          setPaymentStep('checkout');
        }, 2000);
      } else {
        setPaymentStep('failed');
      }
    } catch {
      setPaymentStep('failed');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          Підписка та білінг (Billing & Subscription)
        </h1>
        <p className="text-xs sm:text-sm text-[#9eada4] mt-1">
          Керуйте тарифним планом, платіжними засобами та історією рахунків через LiqPay
        </p>
      </div>

      {/* Current Subscription Status Card */}
      <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-[#63736a] uppercase font-mono">Поточний план</span>
            <span className="text-xs px-2 py-0.5 rounded font-mono font-medium text-[#20b76a] bg-[#20b76a]/10">
              {user.subscriptionStatus === 'active'
                ? 'Активна підписка'
                : user.subscriptionStatus === 'trial'
                ? 'Пробний період'
                : 'Скасовано'}
            </span>
          </div>

          <h2 className="text-2xl font-bold text-white capitalize flex items-baseline gap-2">
            <span>{user.plan === 'developer' ? 'Developer Plan' : 'Free Monitoring'}</span>
            <span className="text-sm font-normal text-[#9eada4]">
              {user.plan === 'developer' ? '$20 / місяць' : '$0 / 30 днів'}
            </span>
          </h2>

          <div className="text-xs text-[#9eada4] mt-2 space-y-1">
            <div>
              Наступне списання коштів:{' '}
              <strong className="text-white font-mono">{user.nextBillingDate}</strong>
            </div>
            <div>
              Метод оплати:{' '}
              <span className="text-white font-mono">LiqPay (Visa •••• 4242)</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {user.plan === 'free' ? (
            <button
              onClick={handleStartUpgrade}
              className="px-5 py-2.5 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer shadow-lg flex items-center justify-center gap-2"
            >
              <CreditCard className="w-4 h-4" />
              <span>Оновити до Developer ($20/mo)</span>
            </button>
          ) : (
            <>
              <button
                onClick={handleStartUpgrade}
                className="px-4 py-2 text-xs font-medium text-white bg-[#1b231e] hover:bg-[#232f27] border border-[#232f27] rounded-lg transition-colors cursor-pointer"
              >
                Оновити картку LiqPay
              </button>

              {!confirmCancel ? (
                <button
                  onClick={() => setConfirmCancel(true)}
                  className="px-3 py-2 text-xs text-[#63736a] hover:text-red-400 transition-colors"
                >
                  Скасувати підписку
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      cancelSubscription();
                      setConfirmCancel(false);
                    }}
                    className="px-3 py-1.5 text-xs font-semibold text-white bg-red-600 rounded"
                  >
                    Підтвердити скасування
                  </button>
                  <button
                    onClick={() => setConfirmCancel(false)}
                    className="text-xs text-[#9eada4]"
                  >
                    Назад
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Plan Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* FREE MONITORING */}
        <div
          className={`bg-[#151b17] border rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-4 ${
            user.plan === 'free' ? 'border-[#20b76a]/40 bg-[#20b76a]/5' : 'border-[#232f27]'
          }`}
        >
          <div>
            <div className="text-xs font-mono uppercase text-[#9eada4]">Перші 30 днів безкоштовно</div>
            <h3 className="text-lg font-bold text-white mt-1">Free Monitoring</h3>
            <div className="text-2xl font-bold font-mono text-white mt-2">
              $0 <span className="text-xs text-[#63736a] font-normal">/ 30 днів trial</span>
            </div>
            <p className="text-xs text-[#9eada4] mt-2">
              Ідеально для початківців та ознайомлення зі станом власної інфраструктури.
            </p>

            <ul className="mt-5 space-y-2.5 text-xs text-[#9eada4]">
              <li className="flex items-center gap-2 text-white">
                <CheckCircle2 className="w-4 h-4 text-[#20b76a] shrink-0" />
                <span>Моніторинг власних серверів (CPU, RAM, Disk)</span>
              </li>
              <li className="flex items-center gap-2 text-white">
                <CheckCircle2 className="w-4 h-4 text-[#20b76a] shrink-0" />
                <span>Системні метрики та графіки за 24 години</span>
              </li>
              <li className="flex items-center gap-2 text-white">
                <CheckCircle2 className="w-4 h-4 text-[#20b76a] shrink-0" />
                <span>Telegram Notifications бот</span>
              </li>
              <li className="flex items-center gap-2 text-[#63736a]">
                <span className="w-4 text-center">✕</span>
                <span>Без автоматичного деплою вебпроєктів</span>
              </li>
            </ul>
          </div>

          <div>
            {user.plan === 'free' ? (
              <span className="block text-center py-2 text-xs font-semibold text-[#20b76a] bg-[#20b76a]/10 rounded-lg font-mono">
                Поточний план
              </span>
            ) : (
              <button
                onClick={() => setUser((prev) => ({ ...prev, plan: 'free' }))}
                className="w-full py-2 text-xs font-medium text-[#9eada4] hover:text-white bg-[#1b231e] rounded-lg transition-colors cursor-pointer"
              >
                Перейти на Free
              </button>
            )}
          </div>
        </div>

        {/* DEVELOPER PLAN */}
        <div
          className={`bg-[#151b17] border rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-4 ${
            user.plan === 'developer' ? 'border-[#20b76a] bg-[#20b76a]/5' : 'border-[#232f27]'
          }`}
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-[#20b76a] font-semibold">
                Найпопулярніший
              </span>
              <span className="text-[10px] font-mono text-[#20b76a] bg-[#20b76a]/15 px-2 py-0.5 rounded">
                Developer
              </span>
            </div>
            <h3 className="text-lg font-bold text-white mt-1">Developer Plan</h3>
            <div className="text-2xl font-bold font-mono text-white mt-2">
              $20 <span className="text-xs text-[#63736a] font-normal">/ місяць</span>
            </div>
            <p className="text-xs text-[#9eada4] mt-2">
              Повний стек для Vibe Coders, фрилансерів та команд з автоматичним CI/CD деплоєм.
            </p>

            <ul className="mt-5 space-y-2.5 text-xs text-white">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#20b76a] shrink-0" />
                <span>Усі можливості моніторингу та телеметрії</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#20b76a] shrink-0" />
                <span>Автоматичний деплой з GitHub на будь-який сервер</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#20b76a] shrink-0" />
                <span>Управління проєктами та доменами</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#20b76a] shrink-0" />
                <span>Повна історія деплоїв, build і runtime логи</span>
              </li>
            </ul>
          </div>

          <div>
            {user.plan === 'developer' ? (
              <span className="block text-center py-2 text-xs font-semibold text-[#20b76a] bg-[#20b76a]/15 rounded-lg font-mono">
                ✓ Активний план
              </span>
            ) : (
              <button
                onClick={handleStartUpgrade}
                className="w-full py-2.5 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer shadow-md"
              >
                Активувати Developer через LiqPay
              </button>
            )}
          </div>
        </div>
      </div>

      {/* VPS Rental Notice Box */}
      <div className="p-4 bg-[#0d120f] border border-[#232f27] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-[#20b76a] shrink-0" />
          <p className="text-[#9eada4]">
            <strong>Зверніть увагу:</strong> Оренда хмарних серверів (VPS) оплачується окремо від тарифу підписки залежно від обраної конфігурації провайдера DigitalOcean.
          </p>
        </div>
      </div>

      {/* Invoices History Table */}
      <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-5 space-y-4">
        <h3 className="text-sm font-semibold text-white">
          Історія платежів та квитанції (Payment History)
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-[#0d120f] border-b border-[#232f27] text-[#63736a] uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">Номер рахунку</th>
                <th className="py-3 px-4">Дата</th>
                <th className="py-3 px-4">Опис</th>
                <th className="py-3 px-4">Спосіб оплати</th>
                <th className="py-3 px-4 text-right">Сума</th>
                <th className="py-3 px-4 text-center">Статус</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#232f27] text-[#9eada4]">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#1b231e]/50 transition-colors">
                  <td className="py-3 px-4 text-white font-semibold">{inv.invoiceNumber}</td>
                  <td className="py-3 px-4">{inv.date}</td>
                  <td className="py-3 px-4 font-sans text-xs">{inv.description}</td>
                  <td className="py-3 px-4">{inv.paymentMethod}</td>
                  <td className="py-3 px-4 text-right text-white tabular-nums font-bold">
                    ${inv.amount.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="inline-block px-2 py-0.5 rounded text-[10px] bg-[#20b76a]/15 text-[#20b76a] font-semibold">
                      {inv.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* LiqPay Checkout Modal */}
      <Modal
        isOpen={liqpayModalOpen}
        onClose={() => setLiqpayModalOpen(false)}
        title="Оплата через LiqPay"
        subtitle="Безпечний платіжний шлюз для активації тарифу ServerWatch"
        maxWidth="md"
      >
        <div className="space-y-5">
          {paymentStep === 'checkout' && (
            <form onSubmit={handleLiqPaySubmit} className="space-y-4">
              <div className="p-3 bg-[#0d120f] border border-[#232f27] rounded-lg flex items-center justify-between text-xs">
                <div>
                  <div className="text-[#63736a]">Тариф:</div>
                  <div className="text-white font-bold">Developer Plan (1 місяць)</div>
                </div>
                <div className="text-right">
                  <div className="text-[#63736a]">Сума до оплати:</div>
                  <div className="text-lg font-mono font-bold text-[#20b76a]">$20.00 USD</div>
                </div>
              </div>

              {/* Card input imitation */}
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-[#9eada4] mb-1">
                    Номер банківської картки (Visa / Mastercard)
                  </label>
                  <div className="relative">
                    <CreditCard className="w-4 h-4 text-[#63736a] absolute left-3 top-3" />
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg pl-9 pr-3 py-2 text-xs text-white font-mono focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-[#9eada4] mb-1">
                      Термін дії
                    </label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#9eada4] mb-1">CVV</label>
                    <input
                      type="password"
                      maxLength={3}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="p-3 bg-[#0d120f] border border-[#232f27] rounded-lg flex items-center gap-2 text-xs text-[#63736a]">
                <Lock className="w-3.5 h-3.5 text-[#20b76a] shrink-0" />
                <span>Захищене з'єднання з LiqPay API (3D Secure 2.0)</span>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setLiqpayModalOpen(false)}
                  className="flex-1 py-2 text-xs font-medium text-[#9eada4] bg-[#1b231e] rounded-lg transition-colors"
                >
                  Скасувати
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer shadow-md"
                >
                  Оплатити $20.00
                </button>
              </div>
            </form>
          )}

          {paymentStep === 'processing' && (
            <div className="py-10 text-center space-y-3">
              <span className="w-10 h-10 border-3 border-[#20b76a] border-t-transparent rounded-full animate-spin inline-block" />
              <div className="text-sm font-semibold text-white">
                Обробка платежу через LiqPay Gateway...
              </div>
              <p className="text-xs text-[#9eada4]">
                Будь ласка, зачекайте. Перевіряємо підтвердження 3D Secure.
              </p>
            </div>
          )}

          {paymentStep === 'success' && (
            <div className="py-6 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#20b76a] mx-auto" />
              <div className="text-base font-bold text-white">Оплату успішно підтверджено!</div>
              <p className="text-xs text-[#9eada4]">
                Тариф Developer Plan активовано. Повернення до ServerWatch...
              </p>
            </div>
          )}

          {paymentStep === 'failed' && (
            <div className="py-6 text-center space-y-3">
              <AlertTriangle className="w-12 h-12 text-red-400 mx-auto" />
              <div className="text-base font-bold text-white">Помилка проведення платежу</div>
              <p className="text-xs text-[#9eada4]">
                Банк відхилив операцію або сталася помилка ліміту.
              </p>
              <button
                onClick={() => setPaymentStep('checkout')}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#1b231e] rounded-lg"
              >
                Спробувати ще раз
              </button>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};
