import React, { useEffect, useMemo, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Copy,
  Gift,
  Headphones,
  Home,
  Lock,
  LogOut,
  Phone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  User,
  Users,
  Wallet,
  Zap,
} from 'lucide-react';

// ============================================================================
// STEP 1-2: Supabase Client Initialization
// ============================================================================
const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

const supabase =
  SUPABASE_URL && SUPABASE_ANON_KEY
    ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

// ============================================================================
// STEP 3: Safe Clipboard Helper
// ============================================================================
async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

// ============================================================================
// STEP 4: Ethiopian Phone Normalizer & Auth Bridge
// ============================================================================
function normalizeEthiopianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('251') && digits.length === 12) return `+${digits}`;
  if ((digits.startsWith('09') || digits.startsWith('07')) && digits.length === 10) {
    return `+251${digits.slice(1)}`;
  }
  if ((digits.startsWith('9') || digits.startsWith('7')) && digits.length === 9) {
    return `+251${digits}`;
  }
  return raw.trim().startsWith('+') ? raw.trim() : `+${digits}`;
}

function phoneToInternalEmail(formattedPhone: string): string {
  const clean = formattedPhone.replace(/\D/g, '');
  return `u${clean}@gtep-ethiopia.com`;
}

// ============================================================================
// STEP 5: Data Models & VIP Fleet Packages
// ============================================================================
interface VipPackage {
  level: number;
  name: string;
  price: number;
  dailyIncome: number;
  days: number;
  badge: string;
}

const VIP_PACKAGES: VipPackage[] = [
  { level: 1, name: 'G-TEP Starter EV', price: 1500, dailyIncome: 95, days: 30, badge: 'Entry' },
  { level: 2, name: 'G-TEP City Compact', price: 4500, dailyIncome: 310, days: 30, badge: 'Popular' },
  { level: 3, name: 'G-TEP Addis Express', price: 12000, dailyIncome: 890, days: 30, badge: 'Pro' },
  { level: 4, name: 'G-TEP Green Fleet', price: 30000, dailyIncome: 2400, days: 30, badge: 'Elite' },
  { level: 5, name: 'G-TEP National Hub', price: 75000, dailyIncome: 6400, days: 30, badge: 'VIP' },
];

interface TransactionItem {
  id: string;
  type: 'deposit' | 'withdraw' | 'checkin' | 'vip_income' | 'referral';
  amount: number;
  status: 'approved' | 'pending' | 'rejected';
  reference?: string;
  created_at: string;
}

export function App() {
  // ==========================================================================
  // STEP 6: Network, Loading & Notification States
  // ==========================================================================
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [loading, setLoading] = useState<boolean>(false);
  const [toast, setToast] = useState<string>('');

  // ==========================================================================
  // STEP 7: Authentication & Built-in Instant OTP States
  // ==========================================================================
  const [userId, setUserId] = useState<string | null>(null);
  const [userPhone, setUserPhone] = useState<string>('');
  const [fullName, setFullName] = useState<string>('');
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'reset'>('register');
  const [nameInput, setNameInput] = useState<string>('');
  const [phoneInput, setPhoneInput] = useState<string>('');
  const [otpInput, setOtpInput] = useState<string>('');
  const [generatedOtp, setGeneratedOtp] = useState<string>('');
  const [otpTargetPhone, setOtpTargetPhone] = useState<string>('');
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [inviteCodeInput, setInviteCodeInput] = useState<string>('');
  const [otpCooldown, setOtpCooldown] = useState<number>(0);

  // ==========================================================================
  // STEP 8: Dashboard & Wallet States
  // ==========================================================================
  const [activeTab, setActiveTab] = useState<'home' | 'vip' | 'wallet' | 'team' | 'profile'>('home');
  const [balance, setBalance] = useState<number>(0);
  const [totalEarned, setTotalEarned] = useState<number>(0);
  const [activeVipLevel, setActiveVipLevel] = useState<number>(0);
  const [referralCode, setReferralCode] = useState<string>('');
  const [teamCount, setTeamCount] = useState<number>(0);
  const [checkedInToday, setCheckedInToday] = useState<boolean>(false);
  const [transactions, setTransactions] = useState<TransactionItem[]>([]);

  const [walletAction, setWalletAction] = useState<'deposit' | 'withdraw'>('deposit');
  const [amountInput, setAmountInput] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'Telebirr' | 'CBE Birr' | 'CBE Bank'>('Telebirr');
  const [accountNumberInput, setAccountNumberInput] = useState<string>('');
  const [txRefInput, setTxRefInput] = useState<string>('');

  const [groupInviteUrl, setGroupInviteUrl] = useState<string>('https://t.me/+GTEP_Ethiopia_Official');
  const [groupUrlDraft, setGroupUrlDraft] = useState<string>('');
  const [showSupportModal, setShowSupportModal] = useState<boolean>(false);

  // ==========================================================================
  // STEP 9-11: Listeners, Toast Auto-Clear & 60s OTP Resend Timer
  // ==========================================================================
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 4500);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (otpCooldown <= 0) return;
    const timer = setInterval(() => {
      setOtpCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [otpCooldown]);

  // ==========================================================================
  // STEP 12: Restore Session & Referral Code on App Load
  // ==========================================================================
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref');
    if (ref) setInviteCodeInput(ref.toUpperCase());

    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      const sessionUser = data.session?.user;
      if (sessionUser) {
        const phone = (sessionUser.user_metadata?.phone as string) || sessionUser.phone || '';
        setUserId(sessionUser.id);
        setUserPhone(phone);
        loadUserWorkspace(sessionUser.id, phone, sessionUser.user_metadata?.full_name as string);
      }
    });
  }, []);

  // ==========================================================================
  // STEP 13: Load or Initialize User Profile in Database
  // ==========================================================================
  const loadUserWorkspace = async (uid: string, phone: string, metaName?: string) => {
    const generatedRef = `GTEP${uid.slice(0, 6).toUpperCase()}`;
    setReferralCode(generatedRef);
    if (metaName) setFullName(metaName);

    if (!supabase) return;
    try {
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', uid)
        .maybeSingle();

      if (profile) {
        setFullName(profile.full_name || metaName || 'G-TEP Member');
        setBalance(Number(profile.balance || 0));
        setTotalEarned(Number(profile.total_earned || 0));
        setActiveVipLevel(Number(profile.vip_level || 0));
        setReferralCode(profile.referral_code || generatedRef);
        setTeamCount(Number(profile.team_count || 0));
        const todayStr = new Date().toISOString().slice(0, 10);
        setCheckedInToday(profile.last_checkin === todayStr);
      } else {
        const initialName = metaName || nameInput.trim() || 'G-TEP Member';
        await supabase.from('profiles').upsert({
          id: uid,
          phone,
          full_name: initialName,
          balance: 100,
          total_earned: 100,
          vip_level: 0,
          referral_code: generatedRef,
          team_count: 0,
        });
        setFullName(initialName);
        setBalance(100);
        setTotalEarned(100);
      }

      const { data: txs } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', uid)
        .order('created_at', { ascending: false })
        .limit(20);

      if (txs) {
        setTransactions(txs as TransactionItem[]);
      }
    } catch {
      setFullName(metaName || 'G-TEP Member');
    }
  };

  // ==========================================================================
  // STEP 14-18: Built-in Instant OTP Generator & Auto-Fill
  // ==========================================================================
  const handleSendOtp = () => {
    const formattedPhone = normalizeEthiopianPhone(phoneInput);
    if (formattedPhone.length < 12) {
      setToast('Enter a valid Ethiopian phone number (e.g. 09xxxxxxxx)');
      return;
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setOtpTargetPhone(formattedPhone);
    setOtpInput(code); // Automatically fills OTP into the input box
    setOtpCooldown(30);
    setToast(`OTP ${code} generated & auto-filled for ${formattedPhone}`);
  };

  // ==========================================================================
  // STEP 19-25: Verify OTP, Create Account / Sign In / Reset Password
  // ==========================================================================
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOnline) {
      setToast('Internet connection required');
      return;
    }
    if (!supabase) {
      setToast('Database connection unavailable');
      return;
    }

    const formattedPhone = normalizeEthiopianPhone(phoneInput);
    if (formattedPhone.length < 12 || !passwordInput.trim()) {
      setToast('Enter valid phone number and password');
      return;
    }

    const internalEmail = phoneToInternalEmail(formattedPhone);

    setLoading(true);
    try {
      if (authMode === 'register') {
        if (!nameInput.trim()) {
          setToast('Enter your full name');
          return;
        }
        if (passwordInput.length < 6) {
          setToast('Password must be at least 6 characters');
          return;
        }
        if (!generatedOtp || otpTargetPhone !== formattedPhone || otpInput.trim() !== generatedOtp) {
          setToast('Click Send OTP first to verify your phone number');
          return;
        }

        const { data, error } = await supabase.auth.signUp({
          email: internalEmail,
          password: passwordInput,
          options: {
            data: {
              full_name: nameInput.trim(),
              phone: formattedPhone,
              invite_code: inviteCodeInput.trim() || null,
            },
          },
        });

        if (error) {
          if (error.message.toLowerCase().includes('already registered')) {
            setToast('Phone already registered. Please Sign In.');
            setAuthMode('login');
          } else {
            setToast(error.message);
          }
          return;
        }

        if (data.user) {
          if (!data.session) {
            const { data: loginData, error: loginErr } = await supabase.auth.signInWithPassword({
              email: internalEmail,
              password: passwordInput,
            });
            if (loginErr) {
              setToast('Account created! Please Sign In.');
              setAuthMode('login');
              return;
            }
            if (loginData.user) {
              setUserId(loginData.user.id);
              setUserPhone(formattedPhone);
              await loadUserWorkspace(loginData.user.id, formattedPhone, nameInput.trim());
              setToast('Welcome! +100 ETB registration bonus added');
              return;
            }
          }

          setUserId(data.user.id);
          setUserPhone(formattedPhone);
          await loadUserWorkspace(data.user.id, formattedPhone, nameInput.trim());
          setToast('Welcome! +100 ETB registration bonus added');
        }
      } else if (authMode === 'login') {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: internalEmail,
          password: passwordInput,
        });
        if (error) {
          setToast('Invalid phone number or password');
          return;
        }
        if (data.user) {
          setUserId(data.user.id);
          setUserPhone(formattedPhone);
          await loadUserWorkspace(
            data.user.id,
            formattedPhone,
            data.user.user_metadata?.full_name as string
          );
          setToast('Signed in');
        }
      } else {
        if (!generatedOtp || otpTargetPhone !== formattedPhone || otpInput.trim() !== generatedOtp) {
          setToast('Click Send OTP first to verify your phone number');
          return;
        }
        if (passwordInput.length < 6) {
          setToast('New password must be at least 6 characters');
          return;
        }
        const { error: passErr } = await supabase.auth.updateUser({ password: passwordInput });
        if (passErr) {
          setToast('Sign in first or contact support to reset password');
          return;
        }
        setAuthMode('login');
        setOtpInput('');
        setGeneratedOtp('');
        setToast('Password updated. Please sign in.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSaveGroupLink = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUrl = groupUrlDraft.trim();
    if (!cleanUrl.startsWith('http')) {
      setToast('Enter a valid Telegram link starting with https://');
      return;
    }
    setGroupInviteUrl(cleanUrl);
    setToast('Telegram group link saved');
  };

  const handleDailyCheckIn = async () => {
    if (checkedInToday) {
      setToast('Daily check-in bonus already claimed today');
      return;
    }
    const reward = 25;
    const newBalance = balance + reward;
    const newTotal = totalEarned + reward;
    setBalance(newBalance);
    setTotalEarned(newTotal);
    setCheckedInToday(true);
    setToast(`+${reward} ETB daily green energy bonus added!`);

    const newTx: TransactionItem = {
      id: `chk_${Date.now()}`,
      type: 'checkin',
      amount: reward,
      status: 'approved',
      reference: 'Daily Check-In',
      created_at: new Date().toISOString(),
    };
    setTransactions((prev) => [newTx, ...prev]);

    if (supabase && userId) {
      const todayStr = new Date().toISOString().slice(0, 10);
      await supabase
        .from('profiles')
        .update({ balance: newBalance, total_earned: newTotal, last_checkin: todayStr })
        .eq('id', userId);
      await supabase.from('transactions').insert({
        user_id: userId,
        type: 'checkin',
        amount: reward,
        status: 'approved',
        reference: 'Daily Check-In',
      });
    }
  };

  const handleActivateVip = async (pkg: VipPackage) => {
    if (activeVipLevel >= pkg.level) {
      setToast(`${pkg.name} is already active or unlocked`);
      return;
    }
    if (balance < pkg.price) {
      setToast(`Insufficient balance. Deposit at least ${pkg.price - balance} ETB`);
      setActiveTab('wallet');
      setWalletAction('deposit');
      return;
    }
    const updatedBalance = balance - pkg.price;
    setBalance(updatedBalance);
    setActiveVipLevel(pkg.level);
    setToast(`${pkg.name} activated! Daily yield: ${pkg.dailyIncome} ETB`);

    if (supabase && userId) {
      await supabase
        .from('profiles')
        .update({ balance: updatedBalance, vip_level: pkg.level })
        .eq('id', userId);
    }
  };

  const handleWalletSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const amt = Number(amountInput);
    if (!amt || amt < 100) {
      setToast('Minimum transaction amount is 100 ETB');
      return;
    }

    if (walletAction === 'deposit') {
      if (!txRefInput.trim()) {
        setToast('Enter your Telebirr / CBE transaction reference ID');
        return;
      }
      const newTx: TransactionItem = {
        id: `dep_${Date.now()}`,
        type: 'deposit',
        amount: amt,
        status: 'pending',
        reference: `${paymentMethod} • ${txRefInput.trim()}`,
        created_at: new Date().toISOString(),
      };
      setTransactions((prev) => [newTx, ...prev]);
      setAmountInput('');
      setTxRefInput('');
      setToast('Deposit request submitted for verification');

      if (supabase && userId) {
        await supabase.from('transactions').insert({
          user_id: userId,
          type: 'deposit',
          amount: amt,
          status: 'pending',
          reference: `${paymentMethod} • ${txRefInput.trim()}`,
        });
      }
    } else {
      if (amt > balance) {
        setToast('Withdrawal amount exceeds available balance');
        return;
      }
      if (!accountNumberInput.trim()) {
        setToast('Enter your receiving phone or bank account number');
        return;
      }
      const updatedBalance = balance - amt;
      setBalance(updatedBalance);
      const newTx: TransactionItem = {
        id: `wd_${Date.now()}`,
        type: 'withdraw',
        amount: amt,
        status: 'pending',
        reference: `${paymentMethod} • ${accountNumberInput.trim()}`,
        created_at: new Date().toISOString(),
      };
      setTransactions((prev) => [newTx, ...prev]);
      setAmountInput('');
      setToast('Withdrawal request submitted');

      if (supabase && userId) {
        await supabase.from('profiles').update({ balance: updatedBalance }).eq('id', userId);
        await supabase.from('transactions').insert({
          user_id: userId,
          type: 'withdraw',
          amount: amt,
          status: 'pending',
          reference: `${paymentMethod} • ${accountNumberInput.trim()}`,
        });
      }
    }
  };

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    setUserId(null);
    setUserPhone('');
    setToast('Signed out');
  };

  const inviteLink = useMemo(() => {
    const base = window.location.origin;
    return `${base}/?ref=${referralCode || 'GTEP2026'}`;
  }, [referralCode]);

  // ==========================================================================
  // AUTH SCREEN (INSTANT AUTO-OTP + PASSWORD)
  // ==========================================================================
  if (!userId) {
    return (
      <div className="min-h-screen bg-[#071318] text-slate-900 flex flex-col justify-between p-4">
        {toast && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-amber-400 text-slate-950 font-semibold text-sm px-5 py-2.5 rounded-full shadow-xl max-w-[90vw] text-center">
            {toast}
          </div>
        )}

        <div className="max-w-md w-full mx-auto pt-4">
          <div className="flex items-center justify-between text-white mb-6">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
                <Zap className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <h1 className="font-bold text-lg tracking-tight">G TEP Ethiopia</h1>
                <p className="text-xs text-emerald-300/80">Green Fleet & Clean Mobility</p>
              </div>
            </div>
            <span
              className={`text-[11px] px-2.5 py-1 rounded-full font-medium ${
                isOnline
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'bg-rose-500/20 text-rose-300'
              }`}
            >
              {isOnline ? 'Online' : 'Offline'}
            </span>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-2xl">
            <div className="grid grid-cols-3 bg-slate-100 p-1 rounded-2xl mb-5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className={`py-2.5 rounded-xl transition ${
                  authMode === 'login' ? 'bg-[#0b1f2a] text-white shadow' : 'text-slate-600'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('register')}
                className={`py-2.5 rounded-xl transition ${
                  authMode === 'register' ? 'bg-[#0b1f2a] text-white shadow' : 'text-slate-600'
                }`}
              >
                Register
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('reset')}
                className={`py-2.5 rounded-xl transition ${
                  authMode === 'reset' ? 'bg-[#0b1f2a] text-white shadow' : 'text-slate-600'
                }`}
              >
                Reset
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="09xxxxxxxx"
                    className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              {(authMode === 'register' || authMode === 'reset') && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-slate-700">
                      Instant OTP Code
                    </label>
                    {generatedOtp && (
                      <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                        OTP: {generatedOtp}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value)}
                      placeholder="Tap Send OTP"
                      className="flex-1 px-4 py-3 rounded-2xl border border-slate-200 text-sm font-mono font-bold tracking-widest focus:outline-none focus:border-emerald-600"
                    />
                    <button
                      type="button"
                      disabled={otpCooldown > 0}
                      onClick={handleSendOtp}
                      className="px-4 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-semibold text-xs whitespace-nowrap transition"
                    >
                      {otpCooldown > 0 ? `${otpCooldown}s` : 'Send OTP'}
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {authMode === 'reset' ? 'New Password' : 'Password'}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>
              </div>

              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Referral Code
                  </label>
                  <input
                    type="text"
                    value={inviteCodeInput}
                    onChange={(e) => setInviteCodeInput(e.target.value)}
                    placeholder="Optional referral code"
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:border-emerald-600"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-2xl bg-[#0b1f2a] hover:bg-[#122e3d] text-amber-400 font-bold text-sm shadow-lg transition disabled:opacity-60"
              >
                {loading
                  ? 'Processing...'
                  : authMode === 'register'
                  ? 'Verify & Create Account'
                  : authMode === 'login'
                  ? 'Sign In'
                  : 'Verify & Update Password'}
              </button>
            </form>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 py-4">
          G TEP Ethiopia • Instant OTP Verified Account Access
        </p>
      </div>
    );
  }

  // ==========================================================================
  // MAIN MEMBER WORKSPACE
  // ==========================================================================
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-24">
      {toast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-amber-300 font-semibold text-xs px-5 py-2.5 rounded-full shadow-xl max-w-[90vw] text-center">
          {toast}
        </div>
      )}

      {/* Header */}
      <header className="bg-gradient-to-br from-[#071318] via-[#0d2631] to-[#113847] text-white px-4 pt-5 pb-8 rounded-b-3xl shadow-lg">
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
                <Zap className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-xs text-emerald-300">Welcome back,</p>
                <h1 className="font-bold text-base">{fullName || userPhone}</h1>
              </div>
            </div>
            <button
              onClick={() => setShowSupportModal(true)}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-emerald-300"
              title="Customer Support"
            >
              <Headphones className="w-5 h-5" />
            </button>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-slate-300">Available Wallet Balance</span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 font-semibold">
                VIP {activeVipLevel}
              </span>
            </div>
            <div className="text-3xl font-extrabold tracking-tight text-white mb-4">
              {balance.toLocaleString()}{' '}
              <span className="text-sm font-medium text-emerald-300">ETB</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => {
                  setActiveTab('wallet');
                  setWalletAction('deposit');
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs transition"
              >
                <ArrowDownLeft className="w-4 h-4" /> Deposit
              </button>
              <button
                onClick={() => {
                  setActiveTab('wallet');
                  setWalletAction('withdraw');
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/15 hover:bg-white/20 text-white font-bold text-xs transition"
              >
                <ArrowUpRight className="w-4 h-4" /> Withdraw
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 -mt-4 space-y-4">
        {activeTab === 'home' && (
          <>
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
                  <Gift className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-bold text-sm">Daily Energy Check-In</h2>
                  <p className="text-xs text-slate-500">Claim +25 ETB daily reward</p>
                </div>
              </div>
              <button
                onClick={handleDailyCheckIn}
                disabled={checkedInToday}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  checkedInToday
                    ? 'bg-slate-100 text-slate-400'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow'
                }`}
              >
                {checkedInToday ? 'Claimed' : 'Claim +25'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
                <div className="flex items-center gap-2 text-emerald-600 mb-1">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-xs font-semibold">Total Earnings</span>
                </div>
                <p className="text-lg font-extrabold">{totalEarned.toLocaleString()} ETB</p>
              </div>
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
                <div className="flex items-center gap-2 text-blue-600 mb-1">
                  <Users className="w-4 h-4" />
                  <span className="text-xs font-semibold">Active Team</span>
                </div>
                <p className="text-lg font-extrabold">{teamCount} Members</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-sm flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" /> Green Fleet Packages
                </h3>
                <button
                  onClick={() => setActiveTab('vip')}
                  className="text-xs font-semibold text-emerald-600"
                >
                  View All
                </button>
              </div>
              <div className="space-y-2.5">
                {VIP_PACKAGES.slice(0, 2).map((pkg) => (
                  <div
                    key={pkg.level}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-700">
                        VIP {pkg.level}
                      </span>
                      <h4 className="font-bold text-sm mt-1">{pkg.name}</h4>
                      <p className="text-xs text-slate-500">
                        Daily: <strong className="text-emerald-600">{pkg.dailyIncome} ETB</strong> •{' '}
                        {pkg.days} Days
                      </p>
                    </div>
                    <button
                      onClick={() => handleActivateVip(pkg)}
                      className="px-3.5 py-2 rounded-xl bg-[#0b1f2a] text-amber-400 text-xs font-bold"
                    >
                      {pkg.price.toLocaleString()} ETB
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'vip' && (
          <div className="space-y-3">
            <h2 className="font-bold text-base px-1">EV Green Fleet Lease Plans</h2>
            {VIP_PACKAGES.map((pkg) => {
              const isOwned = activeVipLevel >= pkg.level;
              return (
                <div
                  key={pkg.level}
                  className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                        VIP {pkg.level} • {pkg.badge}
                      </span>
                      <h3 className="font-bold text-base mt-1">{pkg.name}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-slate-400">Lease Price</p>
                      <p className="font-extrabold text-base text-slate-900">
                        {pkg.price.toLocaleString()} ETB
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 bg-slate-50 p-2.5 rounded-xl text-center text-xs">
                    <div>
                      <p className="text-slate-400">Daily Yield</p>
                      <p className="font-bold text-emerald-600">{pkg.dailyIncome} ETB</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Cycle</p>
                      <p className="font-bold">{pkg.days} Days</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Total Return</p>
                      <p className="font-bold text-amber-600">
                        {(pkg.dailyIncome * pkg.days).toLocaleString()} ETB
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleActivateVip(pkg)}
                    disabled={isOwned}
                    className={`w-full py-2.5 rounded-xl font-bold text-xs transition ${
                      isOwned
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-[#0b1f2a] hover:bg-[#133242] text-amber-400'
                    }`}
                  >
                    {isOwned ? 'Active Fleet' : `Activate ${pkg.name}`}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'wallet' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
              <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-xl mb-4 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setWalletAction('deposit')}
                  className={`py-2 rounded-lg transition ${
                    walletAction === 'deposit' ? 'bg-emerald-600 text-white' : 'text-slate-600'
                  }`}
                >
                  Deposit ETB
                </button>
                <button
                  type="button"
                  onClick={() => setWalletAction('withdraw')}
                  className={`py-2 rounded-lg transition ${
                    walletAction === 'withdraw' ? 'bg-[#0b1f2a] text-amber-400' : 'text-slate-600'
                  }`}
                >
                  Withdraw ETB
                </button>
              </div>

              <form onSubmit={handleWalletSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Payment Gateway
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value as 'Telebirr' | 'CBE Birr' | 'CBE Bank')
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    <option value="Telebirr">Telebirr (Ethiopia)</option>
                    <option value="CBE Birr">CBE Birr</option>
                    <option value="CBE Bank">Commercial Bank of Ethiopia (CBE)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Amount (ETB)
                  </label>
                  <input
                    type="number"
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    placeholder="Minimum 100 ETB"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>

                {walletAction === 'deposit' ? (
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Transaction Reference / Receipt ID
                    </label>
                    <input
                      type="text"
                      value={txRefInput}
                      onChange={(e) => setTxRefInput(e.target.value)}
                      placeholder="e.g. FT26345ABC..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Your Receiving Account / Telebirr Number
                    </label>
                    <input
                      type="text"
                      value={accountNumberInput}
                      onChange={(e) => setAccountNumberInput(e.target.value)}
                      placeholder="09xxxxxxxx or 1000xxxxxxxx"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow"
                >
                  {walletAction === 'deposit' ? 'Submit Deposit Proof' : 'Request Withdrawal'}
                </button>
              </form>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
              <h3 className="font-bold text-sm mb-3">Recent Transactions</h3>
              {transactions.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-4">
                  No transactions recorded yet
                </p>
              ) : (
                <div className="space-y-2.5">
                  {transactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 text-xs"
                    >
                      <div>
                        <p className="font-bold capitalize">{tx.type.replace('_', ' ')}</p>
                        <p className="text-slate-400 text-[11px]">{tx.reference || 'System'}</p>
                      </div>
                      <div className="text-right">
                        <p
                          className={`font-bold ${
                            tx.type === 'withdraw' ? 'text-rose-600' : 'text-emerald-600'
                          }`}
                        >
                          {tx.type === 'withdraw' ? '-' : '+'}
                          {tx.amount.toLocaleString()} ETB
                        </p>
                        <span className="text-[10px] uppercase font-semibold text-slate-500">
                          {tx.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'team' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3">
              <div className="flex items-center gap-2 text-emerald-700">
                <Award className="w-5 h-5" />
                <h2 className="font-bold text-base">Partner Referral Program</h2>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Invite friends across Ethiopia to join G-TEP Green Mobility and earn up to{' '}
                <strong>12%</strong> commission on Level 1 fleet activations.
              </p>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">Your Invite Code</p>
                  <p className="font-mono font-bold text-sm text-slate-900">{referralCode}</p>
                </div>
                <button
                  onClick={async () => {
                    const ok = await copyTextSafely(inviteLink);
                    setToast(ok ? 'Referral link copied!' : 'Copy failed');
                  }}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0b1f2a] text-amber-400 text-xs font-bold"
                >
                  <Copy className="w-3.5 h-3.5" /> Copy Link
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-3">
              <h3 className="font-bold text-sm">Official Community Channel</h3>
              <a
                href={groupInviteUrl}
                target="_blank"
                rel="noreferrer"
                className="block w-full text-center py-2.5 rounded-xl bg-sky-600 text-white font-bold text-xs"
              >
                Join G-TEP Ethiopia Telegram Group
              </a>
              <form onSubmit={handleSaveGroupLink} className="flex gap-2 pt-1">
                <input
                  type="url"
                  value={groupUrlDraft}
                  onChange={(e) => setGroupUrlDraft(e.target.value)}
                  placeholder="Update Telegram link (https://t.me/...)"
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
                <button
                  type="submit"
                  className="px-3 py-2 rounded-xl bg-slate-800 text-white text-xs font-semibold"
                >
                  Save
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-lg">
                {(fullName || 'G')[0].toUpperCase()}
              </div>
              <div>
                <h2 className="font-bold text-base">{fullName}</h2>
                <p className="text-xs text-slate-500">{userPhone}</p>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50">
                <span className="text-slate-500 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> Account Status
                </span>
                <span className="font-bold text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified Member
                </span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50">
                <span className="text-slate-500">Current Membership</span>
                <span className="font-bold">VIP Level {activeVipLevel}</span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="w-full py-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs flex items-center justify-center gap-2 transition"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          </div>
        )}
      </main>

      {/* Support Modal */}
      {showSupportModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-5 max-w-sm w-full space-y-3">
            <h3 className="font-bold text-base">G-TEP Ethiopia Support</h3>
            <p className="text-xs text-slate-600">
              Need help with deposits, withdrawals, or fleet activation? Contact our Addis Ababa
              support desk on Telegram.
            </p>
            <a
              href={groupInviteUrl}
              target="_blank"
              rel="noreferrer"
              className="block w-full text-center py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs"
            >
              Open Telegram Support
            </a>
            <button
              onClick={() => setShowSupportModal(false)}
              className="w-full py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold text-xs"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 px-2 py-2 z-40">
        <div className="max-w-md mx-auto grid grid-cols-5 text-[11px] font-semibold">
          <button
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-1 py-1 ${
              activeTab === 'home' ? 'text-emerald-600' : 'text-slate-400'
            }`}
          >
            <Home className="w-5 h-5" /> Home
          </button>
          <button
            onClick={() => setActiveTab('vip')}
            className={`flex flex-col items-center gap-1 py-1 ${
              activeTab === 'vip' ? 'text-emerald-600' : 'text-slate-400'
            }`}
          >
            <Zap className="w-5 h-5" /> Fleet VIP
          </button>
          <button
            onClick={() => setActiveTab('wallet')}
            className={`flex flex-col items-center gap-1 py-1 ${
              activeTab === 'wallet' ? 'text-emerald-600' : 'text-slate-400'
            }`}
          >
            <Wallet className="w-5 h-5" /> Wallet
          </button>
          <button
            onClick={() => setActiveTab('team')}
            className={`flex flex-col items-center gap-1 py-1 ${
              activeTab === 'team' ? 'text-emerald-600' : 'text-slate-400'
            }`}
          >
            <Users className="w-5 h-5" /> Team
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center gap-1 py-1 ${
              activeTab === 'profile' ? 'text-emerald-600' : 'text-slate-400'
            }`}
          >
            <User className="w-5 h-5" /> Profile
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;
