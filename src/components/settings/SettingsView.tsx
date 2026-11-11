import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  User,
  Send,
  ShieldCheck,
  Lock,
  Key,
  CheckCircle2,
  AlertCircle,
  Copy,
  QrCode,
  Trash2,
  ExternalLink,
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const {
    user,
    setUser,
    toggleTelegramLink,
    verifyAndEnableTOTP,
    disableTOTP,
    setAuthModalOpen,
    setAuthModalMode,
  } = useApp();

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [telegramUsername, setTelegramUsername] = useState(user.telegramUsername || '');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // 2FA TOTP setup state
  const [totpSetupActive, setTotpSetupActive] = useState(false);
  const [totpCode, setTotpCode] = useState('');
  const [totpError, setTotpError] = useState('');
  const [totpSuccess, setTotpSuccess] = useState(false);
  const [copiedSecret, setCopiedSecret] = useState(false);

  // API Token state
  const [apiKey, setApiKey] = useState('sw_live_9a8f4c1e0b2d3e4f5a6b7c8d9e0f1a2b');
  const [copiedApiKey, setCopiedApiKey] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setUser((prev) => ({
      ...prev,
      name,
      email,
      telegramUsername: telegramUsername.replace('@', ''),
    }));
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleVerifyTOTP = (e: React.FormEvent) => {
    e.preventDefault();
    const res = verifyAndEnableTOTP(totpCode);
    if (res.success) {
      setTotpSuccess(true);
      setTotpError('');
      setTimeout(() => {
        setTotpSetupActive(false);
        setTotpSuccess(false);
        setTotpCode('');
      }, 1500);
    } else {
      setTotpError(res.message);
    }
  };

  const handleCopySecret = () => {
    navigator.clipboard.writeText(user.totpSecret || 'JBSWY3DPEHPK3PXP');
    setCopiedSecret(true);
    setTimeout(() => setCopiedSecret(false), 2000);
  };

  const handleCopyApiKey = () => {
    navigator.clipboard.writeText(apiKey);
    setCopiedApiKey(true);
    setTimeout(() => setCopiedApiKey(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          Налаштування облікового запису (Settings)
        </h1>
        <p className="text-xs sm:text-sm text-[#9eada4] mt-1">
          Керуйте даними профілю, інтеграцією Telegram та двофакторною автентифікацією
        </p>
      </div>

      {savedSuccess && (
        <div className="p-3 bg-[#20b76a]/15 border border-[#20b76a]/30 rounded-xl text-xs text-[#20b76a] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Налаштування профілю успішно збережено!</span>
        </div>
      )}

      {/* 1. General Profile */}
      <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-5 sm:p-6 space-y-4">
        <h2 className="text-sm font-semibold text-white">Особисті дані</h2>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#9eada4] mb-1.5">Ім'я</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#9eada4] mb-1.5">Email адреса</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#0d120f] border border-[#232f27] focus:border-[#20b76a] rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer"
            >
              Зберегти зміни
            </button>
          </div>
        </form>
      </div>

      {/* 2. Telegram Bot Integration */}
      <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#29a9eb]/15 border border-[#29a9eb]/30 flex items-center justify-center text-[#29a9eb] shrink-0">
              <Send className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">
                Telegram-бот ServerWatch (@ServerWatchBot)
              </h2>
              <p className="text-xs text-[#9eada4] mt-0.5">
                Миттєві сповіщення про падіння серверів, пікове навантаження та результати деплою
              </p>
            </div>
          </div>

          <span
            className={`text-xs font-mono px-2.5 py-0.5 rounded ${
              user.isTelegramLinked
                ? 'bg-[#20b76a]/15 text-[#20b76a]'
                : 'bg-[#63736a]/20 text-[#9eada4]'
            }`}
          >
            {user.isTelegramLinked ? 'Підключено' : 'Не підключено'}
          </span>
        </div>

        <div className="p-4 bg-[#0d120f] border border-[#232f27] rounded-lg space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs text-white font-medium">
                {user.isTelegramLinked
                  ? `Прив'язаний акаунт: @${user.telegramUsername}`
                  : 'Прив\'язати акаунт Telegram'}
              </div>
              <div className="text-[11px] text-[#63736a] mt-0.5">
                Надішліть команду /start боту або авторизуйтесь в один клік
              </div>
            </div>

            <div className="flex items-center gap-2">
              {user.isTelegramLinked ? (
                <button
                  type="button"
                  onClick={() => toggleTelegramLink()}
                  className="px-3 py-1.5 text-xs text-red-400 hover:text-white bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 rounded-lg transition-colors cursor-pointer"
                >
                  Відв'язати Telegram
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setAuthModalMode('telegram');
                    setAuthModalOpen(true);
                  }}
                  className="px-3.5 py-1.5 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer"
                >
                  Підключити Telegram
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Two-Factor Authentication (TOTP via Google Authenticator) */}
      <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#20b76a]/10 border border-[#20b76a]/30 flex items-center justify-center text-[#20b76a] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-white">
                Двофакторна автентифікація (TOTP / Google Authenticator)
              </h2>
              <p className="text-xs text-[#9eada4] mt-0.5">
                Захистіть свій кабінет одноразовими 6-значними кодами безпеки
              </p>
            </div>
          </div>

          <span
            className={`text-xs font-mono px-2.5 py-0.5 rounded ${
              user.twoFactorEnabled
                ? 'bg-[#20b76a]/15 text-[#20b76a]'
                : 'bg-amber-400/15 text-amber-400'
            }`}
          >
            {user.twoFactorEnabled ? '2FA Увімкнено' : '2FA Вимкнено'}
          </span>
        </div>

        {!user.twoFactorEnabled ? (
          !totpSetupActive ? (
            <div className="p-4 bg-[#0d120f] border border-[#232f27] rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <span className="text-[#9eada4]">
                Двофакторна автентифікація наразі не активна. Рекомендуємо увімкнути для захисту серверних облікових даних.
              </span>
              <button
                type="button"
                onClick={() => setTotpSetupActive(true)}
                className="px-4 py-2 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer shrink-0"
              >
                Увімкнути 2FA
              </button>
            </div>
          ) : (
            /* Interactive TOTP Setup Flow (Step 1 -> 4 from ТЗ) */
            <div className="p-5 bg-[#0d120f] border border-[#232f27] rounded-xl space-y-5">
              <div className="text-xs font-semibold text-white flex items-center gap-2">
                <QrCode className="w-4 h-4 text-[#20b76a]" />
                <span>Налаштування Google Authenticator</span>
              </div>

              {totpSuccess ? (
                <div className="p-4 bg-[#20b76a]/15 border border-[#20b76a]/30 rounded-lg text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-[#20b76a] mx-auto" />
                  <div className="text-xs font-bold text-white">2FA успішно активовано!</div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                    {/* Visual QR Code Mockup */}
                    <div className="bg-white p-3 rounded-lg flex flex-col items-center justify-center max-w-[160px] mx-auto">
                      <div className="w-28 h-28 border-2 border-black p-1 flex flex-col justify-between">
                        <div className="flex justify-between">
                          <div className="w-5 h-5 bg-black" />
                          <div className="w-5 h-5 bg-black" />
                        </div>
                        <div className="flex justify-center">
                          <QrCode className="w-8 h-8 text-black" />
                        </div>
                        <div className="flex justify-between">
                          <div className="w-5 h-5 bg-black" />
                          <div className="w-2 h-2 bg-black self-end" />
                        </div>
                      </div>
                    </div>

                    <div className="text-xs space-y-2">
                      <p className="text-white font-medium">
                        1. Відскануйте QR-код або введіть ключ вручну:
                      </p>
                      <div className="flex items-center gap-2 bg-[#151b17] border border-[#232f27] p-2 rounded font-mono text-[11px] text-[#20b76a]">
                        <span>{user.totpSecret || 'JBSWY3DPEHPK3PXP'}</span>
                        <button
                          type="button"
                          onClick={handleCopySecret}
                          className="text-[#9eada4] hover:text-white transition-colors"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        {copiedSecret && <span className="text-[10px] text-white">Copied!</span>}
                      </div>
                    </div>
                  </div>

                  {/* Code confirmation form */}
                  <form onSubmit={handleVerifyTOTP} className="space-y-3 pt-2">
                    <label className="block text-xs font-medium text-[#9eada4]">
                      2. Введіть 6-значний код підтвердження:
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        maxLength={6}
                        value={totpCode}
                        onChange={(e) => setTotpCode(e.target.value)}
                        placeholder="123456"
                        className="bg-[#151b17] border border-[#232f27] focus:border-[#20b76a] rounded-lg px-3 py-2 text-center text-sm font-mono text-white tracking-widest focus:outline-none w-48"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 text-xs font-semibold text-black bg-[#20b76a] hover:bg-[#1ca15d] rounded-lg transition-colors cursor-pointer"
                      >
                        Підтвердити
                      </button>
                      <button
                        type="button"
                        onClick={() => setTotpSetupActive(false)}
                        className="px-3 py-2 text-xs text-[#9eada4] hover:text-white"
                      >
                        Скасувати
                      </button>
                    </div>

                    {totpError && (
                      <div className="flex items-center gap-1.5 text-xs text-red-400">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{totpError}</span>
                      </div>
                    )}
                  </form>
                </>
              )}
            </div>
          )
        ) : (
          <div className="p-4 bg-[#0d120f] border border-[#232f27] rounded-lg flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-white">
              <CheckCircle2 className="w-4 h-4 text-[#20b76a]" />
              <span>Двофакторний захист Google Authenticator активний.</span>
            </div>
            <button
              type="button"
              onClick={disableTOTP}
              className="px-3 py-1.5 text-xs text-red-400 hover:text-white bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 rounded-lg transition-colors cursor-pointer"
            >
              Вимкнути 2FA
            </button>
          </div>
        )}
      </div>

      {/* 4. API Keys & Webhooks */}
      <div className="bg-[#151b17] border border-[#232f27] rounded-xl p-5 sm:p-6 space-y-4">
        <h2 className="text-sm font-semibold text-white">API Токени та CI/CD Webhooks</h2>
        <p className="text-xs text-[#9eada4]">
          Використовуйте цей токен для автоматизації деплоїв через GitHub Actions або зовнішні скрипти
        </p>

        <div className="flex items-center gap-2 bg-[#0d120f] border border-[#232f27] p-3 rounded-lg font-mono text-xs">
          <Key className="w-4 h-4 text-[#20b76a] shrink-0" />
          <span className="text-[#9eada4] truncate flex-1">{apiKey}</span>
          <button
            type="button"
            onClick={handleCopyApiKey}
            className="p-1.5 text-[#9eada4] hover:text-white transition-colors cursor-pointer shrink-0"
            title="Скопіювати токен"
          >
            <Copy className="w-4 h-4" />
          </button>
          {copiedApiKey && <span className="text-[10px] text-[#20b76a] font-sans">Скопійовано!</span>}
        </div>
      </div>
    </div>
  );
};
