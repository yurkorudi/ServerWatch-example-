import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useOnboarding } from '../../hooks/useOnboarding';
import { Modal } from '../common/Modal';
import {
  Send,
  Lock,
  Mail,
  User,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Copy,
  QrCode,
  ArrowRight,
} from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    authModalOpen,
    setAuthModalOpen,
    authModalMode,
    setAuthModalMode,
    user,
    setUser,
    setIsLoggedIn,
    verifyAndEnableTOTP,
  } = useApp();
  const { goToDashboard } = useOnboarding();

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [telegramHandle, setTelegramHandle] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [totpError, setTotpError] = useState('');
  const [totpSuccess, setTotpSuccess] = useState(false);
  const [copiedSecret, setCopiedSecret] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleEmailAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setUser((prev) => ({
        ...prev,
        email: email || prev.email,
        name: name || prev.name,
      }));
      setIsLoggedIn(true);
      setAuthModalOpen(false);
      goToDashboard();
    }, 800);
  };

  const handleTelegramLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setUser((prev) => ({
        ...prev,
        isTelegramLinked: true,
        telegramUsername: telegramHandle || 'dev_master',
      }));
      setIsLoggedIn(true);
      setAuthModalOpen(false);
      goToDashboard();
    }, 1000);
  };

  const handleGoogleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsLoggedIn(true);
      setAuthModalOpen(false);
      goToDashboard();
    }, 900);
  };

  const handleVerifyTOTP = (e: React.FormEvent) => {
    e.preventDefault();
    const result = verifyAndEnableTOTP(totpCode);
    if (result.success) {
      setTotpSuccess(true);
      setTotpError('');
      setTimeout(() => {
        setAuthModalOpen(false);
        setTotpSuccess(false);
        setTotpCode('');
      }, 1500);
    } else {
      setTotpError(result.message);
    }
  };

  const handleCopySecret = () => {
    if (user.totpSecret) {
      navigator.clipboard.writeText(user.totpSecret);
      setCopiedSecret(true);
      setTimeout(() => setCopiedSecret(false), 2000);
    }
  };

  return (
    <Modal
      isOpen={authModalOpen}
      onClose={() => setAuthModalOpen(false)}
      title={
        authModalMode === 'login'
          ? 'Вхід до ServerWatch'
          : authModalMode === 'register'
          ? 'Реєстрація облікового запису'
          : authModalMode === 'totp'
          ? 'Налаштування 2FA (Google Authenticator)'
          : 'Підключення Telegram'
      }
      subtitle={
        authModalMode === 'login'
          ? 'Увійдіть для управління вашими серверами та деплоями'
          : authModalMode === 'register'
          ? 'Отримайте 30 днів безкоштовного моніторингу серверів'
          : authModalMode === 'totp'
          ? 'Скануйте QR-код для захисту акаунта одноразовими паролями'
          : 'Отримуйте миттєві сповіщення про падіння серверів у Telegram'
      }
      maxWidth="md"
    >
      {/* Tab Switcher if in login/register */}
      {(authModalMode === 'login' || authModalMode === 'register') && (
        <div className="flex items-center gap-1 p-1 bg-[#0f1411] border border-[#232f27] rounded-lg mb-6">
          <button
            type="button"
            onClick={() => setAuthModalMode('login')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              authModalMode === 'login'
                ? 'bg-[#20b76a] text-black shadow'
                : 'text-[#9eada4] hover:text-white'
            }`}
          >
            Увійти
          </button>
          <button
            type="button"
            onClick={() => setAuthModalMode('register')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors ${
              authModalMode === 'register'
                ? 'bg-[#20b76a] text-black shadow'
                : 'text-[#9eada4] hover:text-white'
            }`}
          >
            Реєстрація
          </button>
        </div>
      )}

      {/* Social Logins */}
      {(authModalMode === 'login' || authModalMode === 'register') && (
        <div className="space-y-2.5 mb-6">
          {/* Telegram Login Button */}
          <button
            type="button"
            onClick={handleTelegramLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 bg-[#29a9eb]/15 hover:bg-[#29a9eb]/25 border border-[#29a9eb]/40 text-[#29a9eb] font-semibold text-xs sm:text-sm rounded-lg transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Вхід через Telegram (Telegram Login)</span>
          </button>

          {/* Google Login Button */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 bg-[#1b231e] hover:bg-[#232f27] border border-[#232f27] text-white font-medium text-xs sm:text-sm rounded-lg transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"
              />
              <path
                fill="#4285F4"
                d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
              />
              <path
                fill="#FBBC05"
                d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15.2c0 2.8.7 5.5 1.9 7.9l3.7-2.9z"
              />
              <path
                fill="#34A853"
                d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2-6.4-4.8L1.9 17c1.8 3.7 5.6 6.5 10.1 6.5z"
              />
            </svg>
            <span>Вхід через Google</span>
          </button>

          <div className="flex items-center my-4 text-xs text-[#63736a]">
            <div className="flex-1 border-t border-[#232f27]" />
            <span className="px-3">або електронна пошта</span>
            <div className="flex-1 border-t border-[#232f27]" />
          </div>
        </div>
      )}

      {/* Email / Password Form */}
      {(authModalMode === 'login' || authModalMode === 'register') && (
        <form onSubmit={handleEmailAuth} className="space-y-4">
          {authModalMode === 'register' && (
            <div>
              <label className="block text-xs font-medium text-[#9eada4] mb-1.5">
                Повне ім'я
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#63736a] absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Олександр Петренко"
                  className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg pl-9 pr-3 py-2.5 text-xs text-white placeholder-[#63736a] focus:outline-none transition-colors"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-[#9eada4] mb-1.5">
              Email адреса
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#63736a] absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="developer@company.com"
                className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg pl-9 pr-3 py-2.5 text-xs text-white placeholder-[#63736a] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#9eada4] mb-1.5">
              Пароль
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#63736a] absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg pl-9 pr-3 py-2.5 text-xs text-white placeholder-[#63736a] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer mt-2"
          >
            {loading
              ? 'Обробка...'
              : authModalMode === 'login'
              ? 'Увійти в панель'
              : 'Створити акаунт ServerWatch'}
          </button>
        </form>
      )}

      {/* TOTP 2FA Setup Flow */}
      {authModalMode === 'totp' && (
        <div className="space-y-5">
          {totpSuccess ? (
            <div className="p-4 bg-[#20b76a]/15 border border-[#20b76a]/30 rounded-xl text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-[#20b76a] mx-auto" />
              <div className="text-sm font-semibold text-white">
                Двофакторну автентифікацію активовано!
              </div>
              <p className="text-xs text-[#9eada4]">
                Ваш акаунт тепер надійно захищено кодами з Google Authenticator.
              </p>
            </div>
          ) : (
            <>
              {/* Step 1 & 2: QR Code & Secret */}
              <div className="p-4 bg-[#0d120f] border border-[#232f27] rounded-xl flex flex-col sm:flex-row items-center gap-4">
                {/* Visual QR Code representation */}
                <div className="w-32 h-32 bg-white p-2 rounded-lg flex items-center justify-center shrink-0">
                  <div className="w-full h-full border-2 border-black p-1 flex flex-col justify-between">
                    <div className="flex justify-between">
                      <div className="w-6 h-6 bg-black" />
                      <div className="w-6 h-6 bg-black" />
                    </div>
                    <div className="flex items-center justify-center">
                      <QrCode className="w-10 h-10 text-black" />
                    </div>
                    <div className="flex justify-between">
                      <div className="w-6 h-6 bg-black" />
                      <div className="w-3 h-3 bg-black self-end" />
                    </div>
                  </div>
                </div>

                <div className="text-xs space-y-2 text-left">
                  <div className="text-white font-medium">
                    1. Відскануйте QR-код у додатку Google Authenticator
                  </div>
                  <p className="text-[#9eada4] leading-relaxed">
                    Або додайте вручну секретний ключ:
                  </p>
                  <div className="flex items-center gap-2 bg-[#151b17] border border-[#232f27] px-2.5 py-1.5 rounded font-mono text-[11px] text-[#20b76a]">
                    <span>{user.totpSecret || 'JBSWY3DPEHPK3PXP'}</span>
                    <button
                      type="button"
                      onClick={handleCopySecret}
                      className="text-[#9eada4] hover:text-white transition-colors"
                      title="Скопіювати ключ"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    {copiedSecret && <span className="text-[10px] text-white">Скопійовано!</span>}
                  </div>
                </div>
              </div>

              {/* Step 3: Verify 6-digit Code */}
              <form onSubmit={handleVerifyTOTP} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#9eada4] mb-1.5">
                    2. Введіть 6-значний код із Google Authenticator
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={totpCode}
                    onChange={(e) => setTotpCode(e.target.value)}
                    placeholder="123456"
                    className="w-full text-center tracking-[0.5em] font-mono text-xl py-3 bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg text-white focus:outline-none"
                    autoFocus
                  />
                  {totpError && (
                    <div className="flex items-center gap-1.5 text-xs text-red-400 mt-2">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{totpError}</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setAuthModalOpen(false)}
                    className="flex-1 py-2.5 px-4 text-xs font-medium text-[#9eada4] hover:text-white bg-[#1b231e] rounded-lg transition-colors cursor-pointer"
                  >
                    Скасувати
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 px-4 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer"
                  >
                    Підтвердити та увімкнути
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      )}

      {/* Telegram Linking Flow */}
      {authModalMode === 'telegram' && (
        <div className="space-y-4">
          <div className="p-4 bg-[#0d120f] border border-[#232f27] rounded-xl text-center space-y-3">
            <Send className="w-10 h-10 text-[#29a9eb] mx-auto" />
            <div className="text-sm font-semibold text-white">
              Підключіть бота @ServerWatchBot
            </div>
            <p className="text-xs text-[#9eada4] leading-relaxed">
              Бот надсилатиме сповіщення про падіння серверів, перевищення навантаження CPU/RAM та завершення автоматичних деплоїв із GitHub.
            </p>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#9eada4] mb-1.5">
              Ваш Telegram Username (без @)
            </label>
            <div className="relative">
              <span className="text-xs text-[#63736a] absolute left-3 top-3">@</span>
              <input
                type="text"
                value={telegramHandle}
                onChange={(e) => setTelegramHandle(e.target.value)}
                placeholder="pavlo_dev"
                className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg pl-7 pr-3 py-2.5 text-xs text-white placeholder-[#63736a] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setAuthModalOpen(false)}
              className="flex-1 py-2.5 px-4 text-xs font-medium text-[#9eada4] hover:text-white bg-[#1b231e] rounded-lg transition-colors"
            >
              Пізніше
            </button>
            <button
              type="button"
              onClick={handleTelegramLogin}
              className="flex-1 py-2.5 px-4 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors"
            >
              Зберегти та прив'язати
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
};
