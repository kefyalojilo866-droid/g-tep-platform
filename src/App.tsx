import React, { useState, useEffect } from 'react';
import {
  Zap,
  Car,
  Wallet,
  Users,
  User,
  ShieldCheck,
  TrendingUp,
  ArrowUpRight,
  ArrowDownLeft,
  Copy,
  CheckCircle2,
  Clock,
  XCircle,
  LogOut,
  WifiOff,
  ChevronRight,
  Phone,
  Lock,
  Building2,
  Send,
  Calendar,
  Gift,
  History,
  HelpCircle,
  Shield,
} from 'lucide-react';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const SUPPORT_USERNAME = '@Kvpn247';
const SUPPORT_URL = 'https://t.me/Kvpn247';
const MIN_WITHDRAW_ETB = 200;
const WITHDRAW_FEE_RATE = 0.15;
const DAILY_CHECKIN_ETB = 10;
const PROMO_REG_BONUS_ETB = 200;
  function getSafeSupabaseClient(): SupabaseClient | null {
  try {
    const url = String(import.meta.env.VITE_SUPABASE_URL || '').trim();
    const key = String(import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();
    if (!url.startsWith('https://') || !key) return null;
    return createClient(url, key, {
      auth: { persistSession: true, autoRefreshToken: true },
    });
  } catch {
    return null;
  }
}

const supabase = getSafeSupabaseClient();

function formatEtb(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return `${(Math.round(safe * 100) / 100).toFixed(2)} ETB`;
}

async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.focus();
    area.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(area);
    return copied;
  } catch {
    return false;
  }
}   } catch {
    return false;
  }
}

// <<< እዚህ ጋር አስገባ >>>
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
// <<< እዚህ ድረስ >>>

interface VipPackage {
    
interface VipPackage {
  level: number;
  name: string;
  vehicle: string;
  price: number;
  days: number;
  commissionRate: number;
  commissionAmount: number;
  dailyIncome: number;
  image: string;
}

interface ActiveVipRecord {
  id: string;
  pkg: VipPackage;
  activatedAt: string;
  expiresAt: string;
  daysRemaining: number;
  status: 'active' | 'pending' | 'expired';
}

interface TxRecord {
  id: string;
  type: 'Recharge' | 'Withdrawal' | 'Daily Income' | 'Check-in' | 'Commission';
  amount: number;
  fee?: number;
  netAmount?: number;
  detail: string;
  status: 'pending' | 'approved' | 'rejected' | 'paid';
  createdAt: string;
}

type SectionId =
  | 'home'
  | 'vip'
  | 'earning'
  | 'recharge'
  | 'withdraw'
  | 'wallet'
  | 'team'
  | 'profile'
  | 'admin';
  const VIP_PACKAGES: VipPackage[] = [
  {
    level: 1,
    name: 'VIP 1',
    vehicle: 'Tesla Model S',
    price: 500,
    days: 30,
    commissionRate: 0.25,
    commissionAmount: 125,
    dailyIncome: Number((125 / 30).toFixed(2)),
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80',
  },
  {
    level: 2,
    name: 'VIP 2',
    vehicle: 'Tesla Model 3',
    price: 800,
    days: 40,
    commissionRate: 0.25,
    commissionAmount: 200,
    dailyIncome: Number((200 / 40).toFixed(2)),
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80',
  },
  {
    level: 3,
    name: 'VIP 3',
    vehicle: 'BMW iX',
    price: 1500,
    days: 50,
    commissionRate: 0.25,
    commissionAmount: 375,
    dailyIncome: Number((375 / 50).toFixed(2)),
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=800&q=80',
  },
  {
    level: 4,
    name: 'VIP 4',
    vehicle: 'Mercedes-Benz EQS',
    price: 3000,
    days: 60,
    commissionRate: 0.25,
    commissionAmount: 750,
    dailyIncome: Number((750 / 60).toFixed(2)),
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80',
  },
  {
    level: 5,
    name: 'VIP 5',
    vehicle: 'Hyundai IONIQ 5',
    price: 10000,
    days: 70,
    commissionRate: 0.25,
    commissionAmount: 2500,
    dailyIncome: Number((2500 / 70).toFixed(2)),
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80',
  },
  {
    level: 6,
    name: 'VIP 6',
    vehicle: 'Porsche Taycan',
    price: 20000,
    days: 80,
    commissionRate: 0.25,
    commissionAmount: 5000,
    dailyIncome: Number((5000 / 80).toFixed(2)),
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80',
  },
  {
    level: 7,
    name: 'VIP 7',
    vehicle: 'BYD Seal',
    price: 50000,
    days: 90,
    commissionRate: 0.25,
    commissionAmount: 12500,
    dailyIncome: Number((12500 / 90).toFixed(2)),
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=800&q=80',
  },
];
export default function App() {
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [userId, setUserId] = useState<string | null>(null);
  const [userPhone, setUserPhone] = useState<string>('');
  const [fullName, setFullName] = useState<string>('');
  const [referralCode, setReferralCode] = useState<string>('');
  const [isAdminUser, setIsAdminUser] = useState<boolean>(false);

  const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [phoneInput, setPhoneInput] = useState<string>('');
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [nameInput, setNameInput] = useState<string>('');
  const [otpInput, setOtpInput] = useState<string>('');
  const [otpCooldown, setOtpCooldown] = useState<number>(0);
  const [inviteCodeInput, setInviteCodeInput] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('ref') || '';
  });
  const [loading, setLoading] = useState<boolean>(false);
      const [section, setSection] = useState<SectionId>('home');
  const [availableBalance, setAvailableBalance] = useState<number>(0);
  const [promoBonus, setPromoBonus] = useState<number>(PROMO_REG_BONUS_ETB);
  const [checkedInToday, setCheckedInToday] = useState<boolean>(false);

  const [activeVips, setActiveVips] = useState<ActiveVipRecord[]>([]);
  const [transactions, setTransactions] = useState<TxRecord[]>([]);
  const [groupInviteUrl, setGroupInviteUrl] = useState<string>('');

  const [rechargeChannel, setRechargeChannel] = useState<'CBE' | 'Telebirr'>('CBE');
  const [rechargeAmount, setRechargeAmount] = useState<string>('500');
  const [paymentRef, setPaymentRef] = useState<string>('');
  const [receiptFileName, setReceiptFileName] = useState<string>('');
  const [paymentTimerSeconds, setPaymentTimerSeconds] = useState<number>(1800);

  const [withdrawChannel, setWithdrawChannel] = useState<'CBE' | 'Telebirr'>('Telebirr');
  const [withdrawAccount, setWithdrawAccount] = useState<string>('');
  const [withdrawHolder, setWithdrawHolder] = useState<string>('');
  const [withdrawAmount, setWithdrawAmount] = useState<string>('200');

  const [adminDeposits, setAdminDeposits] = useState<any[]>([]);
  const [adminWithdrawals, setAdminWithdrawals] = useState<any[]>([]);
  const [totalUsersCount, setTotalUsersCount] = useState<number>(0);
  const [adminGroupInput, setAdminGroupInput] = useState<string>('');

  const [toast, setToast] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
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
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (otpCooldown <= 0) return;
    const t = setTimeout(() => setOtpCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [otpCooldown]);

  useEffect(() => {
    if (section !== 'recharge' || paymentTimerSeconds <= 0) return;
    const t = setInterval(() => {
      setPaymentTimerSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [section, paymentTimerSeconds]);
                                 const loadUserWorkspace = async (uid: string, phoneVal: string) => {
    if (!supabase || !navigator.onLine) return;
    try {
      const { data: profile } = await supabase
        .from('profiles')
        .select('full_name, phone, referral_code, role')
        .eq('id', uid)
        .maybeSingle();

      if (profile) {
        setFullName(profile.full_name || '');
        setUserPhone(profile.phone || phoneVal);
        setReferralCode(profile.referral_code || uid.slice(0, 8).toUpperCase());
        setIsAdminUser(profile.role === 'admin');
      } else {
        const generatedCode = uid.replace(/-/g, '').slice(0, 8).toUpperCase();
        await supabase.from('profiles').upsert({
          id: uid,
          full_name: nameInput.trim() || 'G TEP Member',
          phone: phoneVal,
          referral_code: generatedCode,
        });
        setReferralCode(generatedCode);
      }

      const { data: wallet } = await supabase
        .from('wallets')
        .select('available_balance, promotional_bonus')
        .eq('user_id', uid)
        .maybeSingle();

      if (wallet) {
        setAvailableBalance(Number(wallet.available_balance || 0));
        setPromoBonus(Number(wallet.promotional_bonus ?? PROMO_REG_BONUS_ETB));
      } else {
        await supabase.from('wallets').insert({
          user_id: uid,
          available_balance: 0,
          promotional_bonus: PROMO_REG_BONUS_ETB,
          promo_bonus_claimed: true,
        });
        setAvailableBalance(0);
        setPromoBonus(PROMO_REG_BONUS_ETB);
    }
          const [{ data: deps }, { data: wdrs }, { data: groupSetting }] = await Promise.all([
        supabase.from('deposits').select('*').eq('user_id', uid).order('created_at', { ascending: false }).limit(20),
        supabase.from('withdrawals').select('*').eq('user_id', uid).order('created_at', { ascending: false }).limit(20),
        supabase.from('admin_settings').select('value').eq('key', 'telegram_group').maybeSingle(),
      ]);

      const mergedTx: TxRecord[] = [];
      (deps || []).forEach((d: any) => {
        mergedTx.push({
          id: d.id,
          type: 'Recharge',
          amount: Number(d.amount),
          detail: `${d.payment_method} • Ref: ${d.payment_reference}`,
          status: d.status,
          createdAt: new Date(d.created_at).toLocaleString(),
        });
      });
      (wdrs || []).forEach((w: any) => {
        mergedTx.push({
          id: w.id,
          type: 'Withdrawal',
          amount: Number(w.amount),
          fee: Number(w.fee_amount),
          netAmount: Number(w.net_amount),
          detail: `${w.payment_method} • ${w.account_number}`,
          status: w.status,
          createdAt: new Date(w.created_at).toLocaleString(),
        });
      });
      setTransactions(mergedTx);

      if (groupSetting?.value?.invite_url) {
        setGroupInviteUrl(String(groupSetting.value.invite_url));
      }
    } catch {
      // Safe fallback
    }
  };

  useEffect(() => {
    if (!supabase || !isOnline) return;
    supabase.auth.getSession().then(({ data }) => {
      const u = data.session?.user;
      if (u) {
        setUserId(u.id);
        setUserPhone(u.phone || '');
        loadUserWorkspace(u.id, u.phone || '');
      }
    });
  }, [isOnline]);
                                     const handleCopy = async (value: string, key: string, label: string) => {
    const ok = await copyTextSafely(value);
    if (ok) {
      setCopiedKey(key);
      setToast(`${label} copied`);
      setTimeout(() => setCopiedKey(null), 2000);
    } else {
      setToast('Press and hold to copy');
    }
  };

  const loadAdminData = async () => {
    if (!supabase || !isAdminUser || !navigator.onLine) return;
    try {
      const [{ data: deps }, { data: wdrs }, { count }] = await Promise.all([
        supabase.from('deposits').select('*').order('created_at', { ascending: false }).limit(30),
        supabase.from('withdrawals').select('*').order('created_at', { ascending: false }).limit(30),
        supabase.from('profiles').select('*', { count: 'exact', head: true }),
      ]);
      if (deps) setAdminDeposits(deps);
      if (wdrs) setAdminWithdrawals(wdrs);
      if (typeof count === 'number') setTotalUsersCount(count);
      setAdminGroupInput(groupInviteUrl);
    } catch {
      setToast('Unable to load admin records');
    }
  };

  useEffect(() => {
    if (isAdminUser && section === 'admin') {
      loadAdminData();
    }
  }, [isAdminUser, section]);

  const handleAdminDepositDecision = async (dep: any, decision: 'approved' | 'rejected') => {
    if (!supabase || !isAdminUser || !userId || !isOnline) return;
    await supabase
      .from('deposits')
      .update({ status: decision, reviewed_by: userId, reviewed_at: new Date().toISOString() })
      .eq('id', dep.id);

    if (decision === 'approved') {
      const { data: w } = await supabase
        .from('wallets')
        .select('available_balance')
        .eq('user_id', dep.user_id)
        .maybeSingle();
      const updatedBal = Number((Number(w?.available_balance || 0) + Number(dep.amount)).toFixed(2));
      await supabase
        .from('wallets')
        .upsert({ user_id: dep.user_id, available_balance: updatedBal, updated_at: new Date().toISOString() });
    }
    setToast(`Recharge ${decision}`);
    loadAdminData();
  };

  const handleAdminWithdrawDecision = async (wdr: any, decision: 'paid' | 'rejected') => {
    if (!supabase || !isAdminUser || !userId || !isOnline) return;
    await supabase
      .from('withdrawals')
      .update({ status: decision, reviewed_by: userId, reviewed_at: new Date().toISOString() })
      .eq('id', wdr.id);

    if (decision === 'rejected') {
      const { data: w } = await supabase
        .from('wallets')
        .select('available_balance')
        .eq('user_id', wdr.user_id)
        .maybeSingle();
      const refunded = Number((Number(w?.available_balance || 0) + Number(wdr.amount)).toFixed(2));
      await supabase
        .from('wallets')
        .upsert({ user_id: wdr.user_id, available_balance: refunded, updated_at: new Date().toISOString() });
    }
    setToast(`Withdrawal marked ${decision}`);
    loadAdminData();
  };

  const handleSaveTelegramGroup = async () => {
    if (!supabase || !isAdminUser || !isOnline) return;
    const cleanUrl = adminGroupInput.trim();
    await supabase.from('admin_settings').upsert({
      key: 'telegram_group',
      value: { title: 'EV INVEST Telegram Group', invite_url: cleanUrl },
      updated_at: new Date().toISOString(),
    });
    setGroupInviteUrl(cleanUrl);
    setToast('Telegram group link saved');
  };
        const handleSendOtp = async () => {
    if (!isOnline) {
      setToast('Internet connection required to send OTP');
      return;
    }
    const formattedPhone = normalizeEthiopianPhone(phoneInput);
    if (formattedPhone.length < 12) {
      setToast('Enter a valid Ethiopian phone number (e.g. 09xxxxxxxx)');
      return;
    }
    if (!supabase) {
      setToast('Service configuration missing');
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOtp({ phone: formattedPhone });
      if (error) {
        setToast(error.message);
      } else {
        setOtpCooldown(60);
        setToast(`SMS OTP sent to ${formattedPhone}`);
      }
    } finally {
      setLoading(false);
    }
  };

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
    if (!phoneInput.trim() || !passwordInput.trim()) {
      setToast('Enter phone number and password');
      return;
    }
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
        if (!otpInput.trim() || otpInput.trim().length < 4) {
          setToast('Click Send OTP and enter the SMS OTP code first');
          return;
        }

        const { data: verifyData, error: verifyError } = await supabase.auth.verifyOtp({
          phone: formattedPhone,
          token: otpInput.trim(),
          type: 'sms',
        });
        if (verifyError) {
          setToast(verifyError.message);
          return;
        }

        const { error: updateError } = await supabase.auth.updateUser({
          password: passwordInput,
          data: {
            full_name: nameInput.trim(),
            phone: formattedPhone,
            invite_code: inviteCodeInput.trim() || null,
          },
        });
        if (updateError) {
          setToast(updateError.message);
          return;
        }

        if (verifyData?.user) {
          setUserId(verifyData.user.id);
          setUserPhone(formattedPhone);
          await loadUserWorkspace(verifyData.user.id, formattedPhone);
          setToast('Account verified and created!');
        }
      } else if (authMode === 'login') {
        const { data, error } = await supabase.auth.signInWithPassword({
          phone: formattedPhone,
          password: passwordInput,
        });
        if (error) {
          setToast(error.message);
          return;
        }
        if (data.user) {
          setUserId(data.user.id);
          setUserPhone(formattedPhone);
          await loadUserWorkspace(data.user.id, formattedPhone);
          setToast('Signed in');
        }
      } else {
        if (!otpInput.trim()) {
          setToast('Enter SMS OTP code');
          return;
        }
        const { error } = await supabase.auth.verifyOtp({
          phone: formattedPhone,
          token: otpInput.trim(),
          type: 'sms',
        });
        if (error) {
          setToast(error.message);
          return;
        }
        await supabase.auth.updateUser({ password: passwordInput });
        setAuthMode('login');
        setToast('Password updated. Please sign in.');
      }
    } finally {
      setLoading(false);
    }
  };
  
                 const handleDailyCheckIn = async () => {
    if (!isOnline) {
      setToast('Internet required for daily check-in');
      return;
    }
    if (checkedInToday) {
      setToast('Daily check-in already claimed today');
      return;
    }
    if (supabase && userId) {
      const { data, error } = await supabase.rpc('claim_daily_checkin');
      if (error) {
        setToast(error.message);
        return;
      }
      if (typeof data === 'number') {
        setAvailableBalance(Number(data));
      } else {
        setAvailableBalance((b) => Number((b + DAILY_CHECKIN_ETB).toFixed(2)));
      }
    }
    setCheckedInToday(true);
    setTransactions((prev) => [
      {
        id: `CHK-${Date.now()}`,
        type: 'Check-in',
        amount: DAILY_CHECKIN_ETB,
        detail: '24h Daily Check-in Reward',
        status: 'approved',
        createdAt: new Date().toLocaleString(),
      },
      ...prev,
    ]);
    setToast(`+${formatEtb(DAILY_CHECKIN_ETB)} check-in credited`);
  };

  const handlePurchaseVip = async (pkg: VipPackage) => {
    if (!isOnline) {
      setToast('Internet required to activate VIP');
      return;
    }
    if (availableBalance < pkg.price) {
      setToast('Insufficient balance. Opening Recharge.');
      setPaymentTimerSeconds(1800);
      setSection('recharge');
      return;
    }
    if (supabase && userId) {
      const { error } = await supabase.rpc('purchase_vip_package', { p_level: pkg.level });
      if (error) {
        setToast(error.message);
        return;
      }
    }
    setAvailableBalance((b) => Number((b - pkg.price).toFixed(2)));
    const now = new Date();
    const exp = new Date(now.getTime() + pkg.days * 86400000);
    setActiveVips((prev) => [
      {
        id: `VIP-${Date.now()}`,
        pkg,
        activatedAt: now.toLocaleDateString(),
        expiresAt: exp.toLocaleDateString(),
        daysRemaining: pkg.days,
        status: 'active',
      },
      ...prev,
    ]);
    setToast(`${pkg.name} (${pkg.vehicle}) activated`);
  };
        const handleRechargeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOnline) {
      setToast('Internet required to submit recharge');
      return;
    }
    const amt = Number(rechargeAmount);
    if (!Number.isFinite(amt) || amt <= 0) {
      setToast('Enter a valid recharge amount');
      return;
    }
    if (!paymentRef.trim()) {
      setToast('Enter payment reference code');
      return;
    }
    if (supabase && userId) {
      const { error } = await supabase.from('deposits').insert({
        user_id: userId,
        payment_method: rechargeChannel,
        amount: Number(amt.toFixed(2)),
        payment_reference: paymentRef.trim(),
        receipt_url: receiptFileName || null,
        status: 'pending',
      });
      if (error) {
        setToast(error.message);
        return;
      }
    }
    setTransactions((prev) => [
      {
        id: `DEP-${Date.now()}`,
        type: 'Recharge',
        amount: Number(amt.toFixed(2)),
        detail: `${rechargeChannel} • Ref: ${paymentRef.trim()}`,
        status: 'pending',
        createdAt: new Date().toLocaleString(),
      },
      ...prev,
    ]);
    setPaymentRef('');
    setReceiptFileName('');
    setToast('Recharge submitted (Pending manual verification, ~30 mins)');
  };

  const handleWithdrawSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOnline) {
      setToast('Internet required to request withdrawal');
      return;
    }
    const amt = Number(withdrawAmount);
    if (!Number.isFinite(amt) || amt < MIN_WITHDRAW_ETB) {
      setToast(`Minimum withdrawal is ${formatEtb(MIN_WITHDRAW_ETB)}`);
      return;
    }
    if (amt > availableBalance) {
      setToast('Amount exceeds available balance');
      return;
    }
    if (!withdrawAccount.trim() || !withdrawHolder.trim()) {
      setToast('Enter account number and account holder name');
      return;
    }
    const fee = Number((amt * WITHDRAW_FEE_RATE).toFixed(2));
    const net = Number((amt - fee).toFixed(2));
    if (supabase && userId) {
      const { error } = await supabase.from('withdrawals').insert({
        user_id: userId,
        payment_method: withdrawChannel,
        account_number: withdrawAccount.trim(),
        account_holder: withdrawHolder.trim(),
        amount: Number(amt.toFixed(2)),
        fee_rate: WITHDRAW_FEE_RATE,
        fee_amount: fee,
        net_amount: net,
        status: 'pending',
      });
      if (error) {
        setToast(error.message);
        return;
      }
      const nextBal = Number((availableBalance - amt).toFixed(2));
      await supabase.from('wallets').update({ available_balance: nextBal }).eq('user_id', userId);
      setAvailableBalance(nextBal);
    }
    setTransactions((prev) => [
      {
        id: `WDR-${Date.now()}`,
        type: 'Withdrawal',
        amount: Number(amt.toFixed(2)),
        fee,
        netAmount: net,
        detail: `${withdrawChannel} • ${withdrawAccount.trim()}`,
        status: 'pending',
        createdAt: new Date().toLocaleString(),
      },
      ...prev,
    ]);
    setWithdrawAmount('');
    setToast(`Withdrawal submitted: Net ${formatEtb(net)} after 15% fee`);
  };
          if (!userId) {
    return (
      <div className="min-h-screen bg-[#0B192C] text-white flex flex-col justify-between p-5 max-w-md mx-auto">
        {toast && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#D4AF37] text-[#0B192C] px-4 py-2 rounded-full text-xs font-extrabold shadow-lg">
            {toast}
          </div>
        )}

        <div className="pt-4 space-y-2.5">
          {!isOnline && (
            <div className="bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-2xl p-3 text-xs font-bold flex items-center gap-2">
              <WifiOff className="w-4 h-4 shrink-0 text-amber-400" />
              <span>No internet connection. Connect to the internet to sign in or register.</span>
            </div>
          )}

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold">
            <Zap className="w-3.5 h-3.5" />
            <span>Ethiopia Green Fleet & Online Work Network</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">
            G <span className="text-[#D4AF37]">TEP</span>
          </h1>
          <p className="text-slate-300 text-xs leading-relaxed">
            Electric vehicle fleet marketplace, 30–90 day VIP cycles, and verified daily earnings.
          </p>
        </div>

        <form
          onSubmit={handleAuthSubmit}
          className="bg-white text-slate-900 rounded-3xl p-5 shadow-2xl space-y-3 my-4"
        >
          <div className="flex bg-slate-100 p-1 rounded-xl">
            {(['login', 'register', 'forgot'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setAuthMode(m)}
                className={
                  'flex-1 py-2 rounded-lg text-[11px] font-extrabold capitalize transition ' +
                  (authMode === m ? 'bg-[#0B192C] text-[#D4AF37]' : 'text-slate-600')
                }
              >
                {m === 'forgot' ? 'Reset' : m === 'register' ? 'Register' : 'Sign In'}
              </button>
            ))}
          </div>

          {authMode === 'register' && (
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Full Name</label>
              <input
                type="text"
                placeholder="Enter full name"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50 text-sm outline-none font-semibold"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Phone Number</label>
            <div className="flex items-center border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50">
              <Phone className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
              <input
                type="tel"
                placeholder="Enter phone number"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                className="bg-transparent text-sm w-full outline-none font-semibold"
              />
            </div>
          </div>

          {(authMode === 'register' || authMode === 'forgot') && (
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">SMS OTP Code</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  className="min-w-0 flex-1 border border-slate-200 rounded-xl px-3 py-2 bg-slate-50 text-sm outline-none font-semibold"
                />
                <button
                  type="button"
                  disabled={!isOnline || loading || otpCooldown > 0}
                  onClick={handleSendOtp}
                  className="shrink-0 px-3 py-2.5 rounded-xl bg-emerald-600 disabled:bg-slate-300 text-white text-xs font-extrabold"
                >
                  {otpCooldown > 0 ? `${otpCooldown}s` : 'Send OTP'}
                </button>
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              {authMode === 'forgot' ? 'New Password' : 'Password'}
            </label>
            <div className="flex items-center border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50">
              <Lock className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
              <input
                type="password"
                placeholder="Enter password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="bg-transparent text-sm w-full outline-none font-semibold"
              />
            </div>
          </div>

          {authMode === 'register' && (
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Referral Code</label>
              <input
                type="text"
                placeholder="Optional referral code"
                value={inviteCodeInput}
                onChange={(e) => setInviteCodeInput(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50 text-sm outline-none font-semibold"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={!isOnline || loading}
            className="w-full py-3.5 rounded-xl bg-[#0B192C] disabled:bg-slate-400 text-[#D4AF37] font-extrabold text-sm shadow-md transition"
          >
            {loading
              ? 'Please wait...'
              : authMode === 'login'
              ? 'Sign In'
              : authMode === 'register'
              ? 'Create Account'
              : 'Update Password'}
          </button>
        </form>

        <div className="text-center text-[11px] text-slate-400 pb-2">
          G TEP Ethiopia • Secure Account Access
        </div>
      </div>
    );
                                      }
        const inviteUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/?ref=${encodeURIComponent(referralCode || 'GTEP')}`
      : `https://g-tep.kefyalojilo866.workers.dev/?ref=${encodeURIComponent(referralCode || 'GTEP')}`;

  const parsedWithdraw = Number(withdrawAmount) || 0;
  const calculatedFee = Number((parsedWithdraw * WITHDRAW_FEE_RATE).toFixed(2));
  const calculatedNet = Number(Math.max(0, parsedWithdraw - calculatedFee).toFixed(2));
  const timerMins = Math.floor(paymentTimerSeconds / 60);
  const timerSecs = String(paymentTimerSeconds % 60).padStart(2, '0');

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-24 max-w-md mx-auto relative shadow-xl">
      {toast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-[#0B192C] text-[#D4AF37] border border-[#D4AF37]/40 px-4 py-2 rounded-full text-xs font-extrabold shadow-xl">
          {toast}
        </div>
      )}

      {!isOnline && (
        <div className="bg-amber-950 text-amber-200 px-4 py-2.5 text-xs font-bold flex items-center gap-2">
          <WifiOff className="w-4 h-4 text-amber-400 shrink-0" />
          <span>Offline mode: live transactions, check-in, and sync require internet.</span>
        </div>
      )}

      <header className="bg-[#0B192C] text-white px-5 pt-6 pb-7 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#D4AF37] text-[#0B192C] flex items-center justify-center font-black">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-black tracking-tight">G TEP</h1>
              <p className="text-[11px] text-slate-300">{fullName || userPhone || 'Verified Member'}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            Active Member
          </span>
        </div>

        <div className="bg-gradient-to-br from-[#13294B] to-[#091322] border border-[#D4AF37]/30 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-300 font-bold">Available Balance</p>
              <p className="text-xl font-black text-[#D4AF37] mt-0.5">{formatEtb(availableBalance)}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-wider text-emerald-300 font-bold">
                Promotional Credit
              </p>
              <p className="text-sm font-extrabold text-emerald-400">{formatEtb(promoBonus)}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setPaymentTimerSeconds(1800);
                setSection('recharge');
              }}
              className="py-2.5 rounded-xl bg-[#D4AF37] text-[#0B192C] text-xs font-extrabold flex items-center justify-center gap-1.5"
            >
              <ArrowDownLeft className="w-4 h-4" />
              Recharge
            </button>
            <button
              type="button"
              onClick={() => setSection('withdraw')}
              className="py-2.5 rounded-xl bg-white/10 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 border border-white/15"
            >
              <ArrowUpRight className="w-4 h-4" />
              Withdraw
            </button>
          </div>
        </div>
      </header>
            <main className="px-4 pt-4 space-y-4">
        {section === 'home' && (
          <>
            <div className="bg-white rounded-2xl p-4 border border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Gift className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-black text-[#0B192C]">Daily Check-in</p>
                  <p className="text-[11px] text-slate-500">Reward: {formatEtb(DAILY_CHECKIN_ETB)} / 24h</p>
                </div>
              </div>
              <button
                type="button"
                disabled={!isOnline || checkedInToday}
                onClick={handleDailyCheckIn}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 disabled:bg-slate-300 text-white text-xs font-extrabold"
              >
                {checkedInToday ? 'Claimed' : 'Check In'}
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'recharge', label: 'Recharge', icon: ArrowDownLeft },
                { id: 'withdraw', label: 'Withdraw', icon: ArrowUpRight },
                { id: 'vip', label: 'VIP 1–7', icon: Car },
                { id: 'earning', label: 'Income', icon: TrendingUp },
              ].map((quick) => {
                const Icon = quick.icon;
                return (
                  <button
                    key={quick.id}
                    type="button"
                    onClick={() => {
                      if (quick.id === 'recharge') setPaymentTimerSeconds(1800);
                      setSection(quick.id as SectionId);
                    }}
                    className="bg-white p-2.5 rounded-2xl border border-slate-200 flex flex-col items-center gap-1"
                  >
                    <Icon className="w-4 h-4 text-[#0B192C]" />
                    <span className="text-[11px] font-extrabold text-slate-800">{quick.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-black text-[#0B192C]">G TEP Electric Fleet & VIP Packages</h2>
                <button
                  type="button"
                  onClick={() => setSection('vip')}
                  className="text-xs font-bold text-emerald-700"
                >
                  View All 7
                </button>
              </div>
              {VIP_PACKAGES.slice(0, 3).map((pkg) => (
                <div key={pkg.level} className="bg-white rounded-2xl p-4 border border-slate-200 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="px-2 py-0.5 rounded-full bg-[#0B192C] text-[#D4AF37] text-[10px] font-extrabold">
                        {pkg.name} • {pkg.days} Days
                      </span>
                      <h3 className="text-sm font-black text-slate-900 mt-1">{pkg.vehicle}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-black text-[#0B192C]">{formatEtb(pkg.price)}</p>
                      <p className="text-[11px] font-extrabold text-emerald-600">
                        {formatEtb(pkg.dailyIncome)}/day
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!isOnline}
                    onClick={() => handlePurchaseVip(pkg)}
                    className="w-full py-2.5 rounded-xl bg-[#0B192C] disabled:bg-slate-400 text-[#D4AF37] text-xs font-extrabold flex items-center justify-center gap-1"
                  >
                    <span>Activate {pkg.name}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
        {section === 'vip' && (
          <div className="space-y-3">
            <h2 className="text-sm font-black text-[#0B192C]">G TEP VIP Levels (25% Commission)</h2>
            {VIP_PACKAGES.map((pkg) => (
              <div key={pkg.level} className="bg-white rounded-2xl overflow-hidden border border-slate-200">
                <img src={pkg.image} alt={pkg.vehicle} className="w-full h-32 object-cover" />
                <div className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="px-2 py-0.5 rounded-full bg-[#0B192C] text-[#D4AF37] text-[10px] font-extrabold">
                        {pkg.name} • {pkg.days} Income Days
                      </span>
                      <h3 className="text-sm font-black text-slate-900 mt-1">{pkg.vehicle}</h3>
                    </div>
                    <p className="text-sm font-black text-[#0B192C]">{formatEtb(pkg.price)}</p>
                  </div>
                  <div className="grid grid-cols-3 gap-2 bg-slate-50 p-2.5 rounded-xl text-center">
                    <div>
                      <p className="text-[10px] text-slate-500 font-bold">Commission (25%)</p>
                      <p className="text-xs font-black text-emerald-700">{formatEtb(pkg.commissionAmount)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 font-bold">Daily Income</p>
                      <p className="text-xs font-black text-slate-900">{formatEtb(pkg.dailyIncome)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 font-bold">Projected Total</p>
                      <p className="text-xs font-black text-[#0B192C]">
                        {formatEtb(pkg.dailyIncome * pkg.days)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!isOnline}
                    onClick={() => handlePurchaseVip(pkg)}
                    className="w-full py-2.5 rounded-xl bg-[#0B192C] disabled:bg-slate-400 text-[#D4AF37] text-xs font-extrabold"
                  >
                    Purchase {pkg.name} Package
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {section === 'earning' && (
          <div className="space-y-3">
            <h2 className="text-sm font-black text-[#0B192C]">Active VIP Units & 24h Daily Income</h2>
            {activeVips.length === 0 ? (
              <div className="bg-white rounded-2xl p-6 text-center border border-slate-200 space-y-2">
                <p className="text-xs font-bold text-slate-600">No active VIP packages yet.</p>
                <button
                  type="button"
                  onClick={() => setSection('vip')}
                  className="px-4 py-2 rounded-xl bg-[#0B192C] text-[#D4AF37] text-xs font-extrabold"
                >
                  Browse VIP 1–7 Packages
                </button>
              </div>
            ) : (
              activeVips.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl p-4 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#0B192C]">
                      {item.pkg.name} — {item.pkg.vehicle}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold uppercase">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Daily Income: <strong>{formatEtb(item.pkg.dailyIncome)}</strong> • Remaining:{' '}
                    <strong>{item.daysRemaining} days</strong>
                  </p>
                  <p className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>
                      Activated: {item.activatedAt} • Expires: {item.expiresAt}
                    </span>
                  </p>
                </div>
              ))
            )}
          </div>
        )}
                  {section === 'recharge' && (
          <form onSubmit={handleRechargeSubmit} className="bg-white rounded-2xl p-4 border border-slate-200 space-y-3.5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black text-[#0B192C]">Recharge Account</h2>
              <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
                Payment in {timerMins}:{timerSecs} mins
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(['CBE', 'Telebirr'] as const).map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setRechargeChannel(ch)}
                  className={
                    'py-2.5 rounded-xl text-xs font-extrabold border ' +
                    (rechargeChannel === ch
                      ? 'bg-[#0B192C] text-[#D4AF37] border-[#0B192C]'
                      : 'bg-slate-50 text-slate-700 border-slate-200')
                  }
                >
                  {ch}
                </button>
              ))}
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#0B192C]" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-500">
                      {rechargeChannel === 'CBE' ? 'CBE Account Number' : 'Telebirr Phone Number'}
                    </p>
                    <p className="text-xs font-black text-slate-900">
                      {rechargeChannel === 'CBE' ? '1000547016932' : '0902616563'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      rechargeChannel === 'CBE' ? '1000547016932' : '0902616563',
                      'acct-num',
                      'Account number'
                    )
                  }
                  className="px-2.5 py-1.5 rounded-lg bg-[#0B192C] text-[#D4AF37] text-[11px] font-extrabold inline-flex items-center gap-1"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copiedKey === 'acct-num' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                <div>
                  <p className="text-[10px] font-bold text-slate-500">Account Name</p>
                  <p className="text-xs font-black text-slate-900">
                    {rechargeChannel === 'CBE' ? 'Kafalo Jilo' : 'Jilo'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      rechargeChannel === 'CBE' ? 'Kafalo Jilo' : 'Jilo',
                      'acct-name',
                      'Account name'
                    )
                  }
                  className="px-2.5 py-1.5 rounded-lg bg-slate-200 text-slate-800 text-[11px] font-extrabold inline-flex items-center gap-1"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copiedKey === 'acct-name' ? 'Copied' : 'Copy Name'}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Recharge Amount (ETB)</label>
              <input
                type="number"
                step="0.01"
                value={rechargeAmount}
                onChange={(e) => setRechargeAmount(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold bg-slate-50 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Payment Reference</label>
              <input
                type="text"
                placeholder="Enter transaction reference"
                value={paymentRef}
                onChange={(e) => setPaymentRef(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold bg-slate-50 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Upload Payment Receipt</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setReceiptFileName(e.target.files?.[0]?.name || '')}
                className="w-full text-xs text-slate-600"
              />
            </div>

            <button
              type="submit"
              disabled={!isOnline}
              className="w-full py-3 rounded-xl bg-[#0B192C] disabled:bg-slate-400 text-[#D4AF37] text-xs font-extrabold"
            >
              Submit Recharge Request
            </button>
          </form>
        )}

        {section === 'withdraw' && (
          <form onSubmit={handleWithdrawSubmit} className="bg-white rounded-2xl p-4 border border-slate-200 space-y-3.5">
            <h2 className="text-sm font-black text-[#0B192C]">Withdraw ETB (Min {formatEtb(MIN_WITHDRAW_ETB)})</h2>
            <div className="grid grid-cols-2 gap-2">
              {(['Telebirr', 'CBE'] as const).map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setWithdrawChannel(ch)}
                  className={
                    'py-2 rounded-xl text-xs font-extrabold border ' +
                    (withdrawChannel === ch
                      ? 'bg-[#0B192C] text-[#D4AF37] border-[#0B192C]'
                      : 'bg-slate-50 text-slate-700 border-slate-200')
                  }
                >
                  {ch}
                </button>
              ))}
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Account Holder Name</label>
              <input
                type="text"
                placeholder="Enter account holder name"
                value={withdrawHolder}
                onChange={(e) => setWithdrawHolder(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold bg-slate-50 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                {withdrawChannel === 'CBE' ? 'CBE Account Number' : 'Telebirr Phone Number'}
              </label>
              <input
                type="text"
                placeholder="Enter account number"
                value={withdrawAccount}
                onChange={(e) => setWithdrawAccount(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold bg-slate-50 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Amount (Available: {formatEtb(availableBalance)})
              </label>
              <input
                type="number"
                step="0.01"
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm font-bold bg-slate-50 outline-none"
              />
            </div>
            <div className="bg-slate-50 rounded-xl p-3 text-xs space-y-1 border border-slate-200">
              <div className="flex justify-between">
                <span className="text-slate-600">Withdrawal Fee (15%):</span>
                <span className="font-extrabold text-rose-600">-{formatEtb(calculatedFee)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-800 font-bold">Net Payment:</span>
                <span className="font-black text-emerald-700">{formatEtb(calculatedNet)}</span>
              </div>
            </div>
            <button
              type="submit"
              disabled={!isOnline}
              className="w-full py-3 rounded-xl bg-[#D4AF37] disabled:bg-slate-300 text-[#0B192C] text-xs font-extrabold"
            >
              Submit Withdrawal Request
            </button>
          </form>
        )}
        {section === 'wallet' && (
          <div className="bg-white rounded-2xl p-4 border border-slate-200 space-y-3">
            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-[#0B192C]" />
              <h2 className="text-sm font-black text-[#0B192C]">Transaction History</h2>
            </div>
            {transactions.length === 0 ? (
              <p className="text-xs text-slate-500">No transactions recorded yet.</p>
            ) : (
              transactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-none">
                  <div>
                    <p className="text-xs font-black text-slate-900">
                      {tx.type} • {formatEtb(tx.amount)}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {tx.detail} • {tx.createdAt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-slate-100 text-slate-800 capitalize">
                    {tx.status === 'approved' || tx.status === 'paid' ? (
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    ) : tx.status === 'rejected' ? (
                      <XCircle className="w-3 h-3 text-rose-600" />
                    ) : (
                      <Clock className="w-3 h-3 text-amber-600" />
                    )}
                    {tx.status}
                  </span>
                </div>
              ))
            )}
          </div>
        )}

        {section === 'team' && (
          <div className="bg-[#0B192C] text-white rounded-2xl p-5 space-y-3 border border-[#D4AF37]/40">
            <h2 className="text-base font-black text-[#D4AF37]">G TEP Referral & Invite Link</h2>
            <p className="text-xs text-slate-300">
              Share your personal invitation link to track Level 1–5 team referrals.
            </p>
            <div className="bg-white/10 rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-300">
                  Referral Code: <strong className="text-[#D4AF37]">{referralCode || 'GTEP'}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(inviteUrl, 'invite-link', 'Invite link')}
                  className="px-3 py-1.5 rounded-lg bg-[#D4AF37] text-[#0B192C] text-xs font-extrabold inline-flex items-center gap-1"
                >
                  <Copy className="w-3.5 h-3.5" />
                  {copiedKey === 'invite-link' ? 'Copied' : 'Copy Invite Link'}
                </button>
              </div>
              <input
                type="text"
                readOnly
                value={inviteUrl}
                onFocus={(e) => e.currentTarget.select()}
                className="w-full bg-black/25 border border-white/15 rounded-lg px-2.5 py-2 text-[11px] text-white select-all outline-none"
              />
            </div>
          </div>
        )}

        {section === 'profile' && (
          <div className="space-y-3.5">
            <div className="bg-white rounded-2xl p-4 border border-slate-200 space-y-1">
              <h2 className="text-sm font-black text-[#0B192C]">{fullName || 'G TEP Member'}</h2>
              <p className="text-xs text-slate-600">{userPhone}</p>
              <p className="text-[11px] text-slate-500">Referral Code: {referralCode}</p>
              <p className="text-[11px] text-emerald-700 font-bold pt-1">
                Promotional Registration Credit: {formatEtb(promoBonus)} (Non-withdrawable until terms met)
              </p>
              {isAdminUser && (
                <button
                  type="button"
                  onClick={() => setSection('admin')}
                  className="mt-2.5 w-full py-2.5 rounded-xl bg-[#0B192C] text-[#D4AF37] text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
                >
                  <Shield className="w-4 h-4" />
                  Open Admin Manage Panel
                </button>
              )}
            </div>

            <div className="bg-white rounded-2xl p-4 border border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <HelpCircle className="w-5 h-5 text-[#0B192C]" />
                <div>
                  <p className="text-xs font-black text-[#0B192C]">Customer Support</p>
                  <p className="text-[11px] font-bold text-emerald-700">{SUPPORT_USERNAME}</p>
                </div>
              </div>
              <a
                href={SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-[#0B192C] text-[#D4AF37] text-xs font-extrabold inline-flex items-center gap-1"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Contact</span>
              </a>
            </div>

            {groupInviteUrl.trim().length > 0 && (
              <div className="bg-white rounded-2xl p-4 border border-slate-200 flex items-center justify-between">
                <div>
                  <p className="text-xs font-black text-[#0B192C]">EV INVEST Telegram Group</p>
                  <p className="text-[11px] text-slate-500">Official G TEP community channel</p>
                </div>
                <a
                  href={groupInviteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold"
                >
                  Join Group
                </a>
              </div>
            )}

            <button
              type="button"
              onClick={async () => {
                if (supabase) await supabase.auth.signOut();
                setUserId(null);
                setIsAdminUser(false);
                setToast('Signed out');
              }}
              className="w-full py-3 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200 text-xs font-extrabold flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        )}
                        {isAdminUser && section === 'admin' && (
          <div className="space-y-4">
            <div className="bg-[#0B192C] text-white rounded-2xl p-4 border border-[#D4AF37]/40 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-black text-[#D4AF37]">Admin Manage Panel</h2>
                <p className="text-[11px] text-slate-300">Total Registered Users: {totalUsersCount}</p>
              </div>
              <button
                type="button"
                onClick={loadAdminData}
                className="px-3 py-1.5 rounded-lg bg-[#D4AF37] text-[#0B192C] text-xs font-extrabold"
              >
                Refresh
              </button>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-slate-200 space-y-2.5">
              <h3 className="text-xs font-black text-[#0B192C]">EV INVEST Telegram Group Link</h3>
              <input
                type="url"
                placeholder="https://t.me/..."
                value={adminGroupInput}
                onChange={(e) => setAdminGroupInput(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold bg-slate-50 outline-none"
              />
              <button
                type="button"
                onClick={handleSaveTelegramGroup}
                className="w-full py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold"
              >
                Save Group Link
              </button>
            </div>

            <div className="bg-white rounded-2xl p-4 border border-slate-200 space-y-2.5">
              <h3 className="text-xs font-black text-[#0B192C]">Recharge Requests ({adminDeposits.length})</h3>
              {adminDeposits.length === 0 ? (
                <p className="text-xs text-slate-500">No recharge requests.</p>
              ) : (
                adminDeposits.map((dep) => (
                  <div key={dep.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-black">
                        {dep.payment_method} • {formatEtb(Number(dep.amount))}
                      </span>
                      <span className="font-extrabold uppercase text-[10px]">{dep.status}</span>
                    </div>
                    <p className="text-[11px] text-slate-600">Ref: {dep.payment_reference}</p>
                    {dep.status === 'pending' && (
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => handleAdminDepositDecision(dep, 'approved')}
                          className="py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-extrabold"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAdminDepositDecision(dep, 'rejected')}
                          className="py-1.5 rounded-lg bg-rose-600 text-white text-xs font-extrabold"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            <div className="bg-white rounded-2xl p-4 border border-slate-200 space-y-2.5">
              <h3 className="text-xs font-black text-[#0B192C]">Withdrawal Requests ({adminWithdrawals.length})</h3>
              {adminWithdrawals.length === 0 ? (
                <p className="text-xs text-slate-500">No withdrawal requests.</p>
              ) : (
                adminWithdrawals.map((wdr) => (
                  <div key={wdr.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-black">
                        {wdr.payment_method} • Net {formatEtb(Number(wdr.net_amount))}
                      </span>
                      <span className="font-extrabold uppercase text-[10px]">{wdr.status}</span>
                    </div>
                    <p className="text-[11px] text-slate-600">
                      {wdr.account_holder} ({wdr.account_number}) • Gross: {formatEtb(Number(wdr.amount))}
                    </p>
                    {wdr.status === 'pending' && (
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => handleAdminWithdrawDecision(wdr, 'paid')}
                          className="py-1.5 rounded-lg bg-[#0B192C] text-[#D4AF37] text-xs font-extrabold"
                        >
                          Mark Paid
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAdminWithdrawDecision(wdr, 'rejected')}
                          className="py-1.5 rounded-lg bg-rose-600 text-white text-xs font-extrabold"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>

      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-slate-200 px-2 py-2 flex items-center justify-around z-40">
        {[
          { id: 'home', label: 'Home', icon: Zap },
          { id: 'vip', label: 'VIP', icon: Car },
          { id: 'recharge', label: 'Recharge', icon: ArrowDownLeft },
          { id: 'wallet', label: 'History', icon: Wallet },
          { id: 'team', label: 'Team', icon: Users },
          { id: 'profile', label: 'Profile', icon: User },
        ].map((nav) => {
          const IconComponent = nav.icon;
          const active = section === nav.id;
          return (
            <button
              key={nav.id}
              type="button"
              onClick={() => {
                if (nav.id === 'recharge') setPaymentTimerSeconds(1800);
                setSection(nav.id as SectionId);
              }}
              className={
                'flex flex-col items-center gap-1 px-2 py-1 rounded-xl text-[10px] font-extrabold ' +
                (active ? 'text-[#0B192C]' : 'text-slate-400')
              }
            >
              <div className={'p-1.5 rounded-xl ' + (active ? 'bg-[#0B192C] text-[#D4AF37]' : '')}>
                <IconComponent className="w-4 h-4" />
              </div>
              <span>{nav.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
                  }
              
