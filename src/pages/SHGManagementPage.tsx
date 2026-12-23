import React, { useState } from 'react';
import {
  Users2,
  CheckCircle2,
  Plus,
  ShieldCheck,
  Clock
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SHGMember } from '../types';
import { DisclaimerBanner } from '../components/common/DisclaimerBanner';
import { getUI } from '../utils/i18n';

export const SHGManagementPage: React.FC = () => {
  const { shgGroup, shgMembers, updateMemberContribution, recordSHGPayout, addSHGMember, userLanguage } = useApp();
  const ui = getUI(userLanguage);

  const [selectedMember, setSelectedMember] = useState<SHGMember | null>(null);
  const [contributionUnits, setContributionUnits] = useState('5');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [payoutModalMember, setPayoutModalMember] = useState<SHGMember | null>(null);
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRole, setNewMemberRole] = useState('Artisan Weaver & Craft');
  const [newMemberPhone, setNewMemberPhone] = useState('+91 ');
  const [newMemberSkill, setNewMemberSkill] = useState('');

  const totalMembersCount = shgMembers.length;
  const totalItemsContributed = shgMembers.reduce((sum, m) => sum + m.itemsContributedCount, 0);
  const totalPayoutDistributed = shgMembers
    .filter(m => m.payoutStatus === 'Paid')
    .reduce((sum, m) => sum + m.totalEarningsShare, 0);
  const pendingPayoutTotal = shgMembers
    .filter(m => m.payoutStatus !== 'Paid')
    .reduce((sum, m) => sum + m.totalEarningsShare, 0);

  const handleAddContribution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMember || Number(contributionUnits) <= 0) return;

    updateMemberContribution(selectedMember.id, Number(contributionUnits));
    setToastMessage(`+${contributionUnits} (${selectedMember.name})`);
    setSelectedMember(null);
    setContributionUnits('5');
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleDisbursePayout = (member: SHGMember) => {
    recordSHGPayout(member.id);
    setPayoutModalMember(null);
    setToastMessage(`₹${member.totalEarningsShare} → ${member.name}`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleCreateMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberName.trim()) return;
    addSHGMember({
      name: newMemberName.trim(),
      role: newMemberRole.trim() || 'Artisan Contributor',
      phone: newMemberPhone.trim() || '+91 98000 11223',
      itemsContributedCount: 0,
      totalEarningsShare: 0,
      specialtySkill: newMemberSkill.trim() || 'Handcrafted Packaging',
    });
    setToastMessage(`${newMemberName.trim()} → ${shgGroup.name}`);
    setNewMemberName('');
    setNewMemberSkill('');
    setShowAddMemberModal(false);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-6">
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-forest-900 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2 border border-gold-400 animate-fade-in text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-gold-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-sand-200 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-forest-50 text-forest-800 rounded-full text-xs font-bold border border-forest-200 mb-2">
            <Users2 className="w-3.5 h-3.5 text-forest-700" />
            <span>{ui.shgDashboard.badge}</span>
          </div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-forest-950">
            {shgGroup.name}
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-600 mt-1">
            {ui.shgDashboard.leaderPrefix} <strong className="text-forest-900">{shgGroup.leaderName}</strong> • {shgGroup.villageOrCity} • {shgGroup.bankLinkedAccount}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3.5 py-1.5 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-bold border border-emerald-200 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>{ui.shgDashboard.govRegistered}</span>
          </span>
          <button
            type="button"
            onClick={() => setShowAddMemberModal(true)}
            className="px-4 py-2 bg-forest-800 hover:bg-forest-900 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
          >
            <Plus className="w-4 h-4 text-gold-300" />
            <span>{ui.shgDashboard.addMemberBtn}</span>
          </button>
        </div>
      </div>

      <DisclaimerBanner
        featureName={ui.nav.shgDashboard}
        backendNeeded="NABARD e-Shakti & PFMS DBT APIs"
      />

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white p-5 rounded-3xl border border-sand-200 shadow-soft">
          <span className="text-xs font-semibold text-charcoal-500">{ui.shgDashboard.activeWomen}</span>
          <div className="text-2xl sm:text-3xl font-black text-forest-950 mt-2">{totalMembersCount}</div>
          <div className="mt-2 text-[11px] text-emerald-700 font-semibold">{ui.shgDashboard.activeContributorsSub}</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-sand-200 shadow-soft">
          <span className="text-xs font-semibold text-charcoal-500">{ui.shgDashboard.sharedProduction}</span>
          <div className="text-2xl sm:text-3xl font-black text-forest-950 mt-2">
            {totalItemsContributed} {ui.shgDashboard.unitsSuffix}
          </div>
          <div className="mt-2 text-[11px] text-charcoal-500">{ui.shgDashboard.sharedCatalogSub}</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-sand-200 shadow-soft">
          <span className="text-xs font-semibold text-charcoal-500">{ui.shgDashboard.distributedEarnings}</span>
          <div className="text-2xl sm:text-3xl font-black text-emerald-700 mt-2">
            ₹{totalPayoutDistributed.toLocaleString('en-IN')}
          </div>
          <div className="mt-2 text-[11px] text-charcoal-500">{ui.shgDashboard.paidDirectSub}</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-sand-200 shadow-soft">
          <span className="text-xs font-semibold text-charcoal-500">{ui.shgDashboard.revolvingBalance}</span>
          <div className="text-2xl sm:text-3xl font-black text-gold-600 mt-2">
            ₹{shgGroup.pooledFundBalance.toLocaleString('en-IN')}
          </div>
          <div className="mt-2 text-[11px] text-forest-800 font-semibold">{ui.shgDashboard.reservedBulkSub}</div>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="bg-white rounded-3xl border border-sand-200 shadow-soft overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-sand-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base text-forest-950">{ui.shgDashboard.ledgerTitle}</h3>
            <p className="text-xs text-charcoal-500">{ui.shgDashboard.ledgerSub}</p>
          </div>
          <span className="text-xs font-bold px-3 py-1 bg-sand-100 rounded-xl text-forest-900">
            {ui.shgDashboard.pendingPayouts} ₹{pendingPayoutTotal.toLocaleString('en-IN')}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-sand-50/70 border-b border-sand-200 text-charcoal-500 font-semibold uppercase text-[10px] tracking-wider">
                <th className="py-3.5 px-5">{ui.shgDashboard.colMember}</th>
                <th className="py-3.5 px-5">{ui.shgDashboard.colSkill}</th>
                <th className="py-3.5 px-5">{ui.shgDashboard.colItems}</th>
                <th className="py-3.5 px-5">{ui.shgDashboard.colShare}</th>
                <th className="py-3.5 px-5">{ui.shgDashboard.colStatus}</th>
                <th className="py-3.5 px-5 text-right">{ui.shgDashboard.colActions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sand-200">
              {shgMembers.map(member => (
                <tr key={member.id} className="hover:bg-sand-50/50 transition">
                  <td className="py-3.5 px-5">
                    <div className="font-bold text-forest-950">{member.name}</div>
                    <div className="text-[10px] text-charcoal-400">{member.phone}</div>
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="font-semibold text-charcoal-800">{member.specialtySkill}</div>
                    <div className="text-[10px] text-charcoal-500">{member.role}</div>
                  </td>
                  <td className="py-3.5 px-5 font-bold text-forest-900">
                    {member.itemsContributedCount} {ui.shgDashboard.unitsSuffix}
                  </td>
                  <td className="py-3.5 px-5 font-extrabold text-forest-950">
                    ₹{member.totalEarningsShare.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3.5 px-5">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                      member.payoutStatus === 'Paid'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {member.payoutStatus === 'Paid' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                      <span>{member.payoutStatus === 'Paid' ? ui.shgDashboard.paidBtn : member.payoutStatus}</span>
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right space-x-1.5">
                    <button
                      onClick={() => setSelectedMember(member)}
                      className="px-2.5 py-1 bg-sand-100 hover:bg-sand-200 text-forest-900 rounded-lg text-[11px] font-bold border border-sand-300 transition"
                    >
                      {ui.shgDashboard.logWorkBtn}
                    </button>
                    {member.payoutStatus !== 'Paid' && (
                      <button
                        onClick={() => setPayoutModalMember(member)}
                        className="px-2.5 py-1 bg-forest-800 hover:bg-forest-900 text-white rounded-lg text-[11px] font-bold transition"
                      >
                        {ui.shgDashboard.payOutBtn}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Log Contribution Modal */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-sand-200">
            <h3 className="font-bold text-lg text-forest-950 mb-1">{ui.shgDashboard.addContribTitle}</h3>
            <p className="text-xs text-charcoal-500 mb-4">{selectedMember.name}</p>
            <form onSubmit={handleAddContribution} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.shgDashboard.unitsAddedLabel}</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={contributionUnits}
                  onChange={(e) => setContributionUnits(e.target.value)}
                  className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300 font-bold text-sm"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setSelectedMember(null)} className="w-1/2 py-2.5 rounded-xl border border-sand-300 font-semibold text-charcoal-600">
                  {ui.common.cancel}
                </button>
                <button type="submit" className="w-1/2 py-2.5 rounded-xl bg-forest-800 text-white font-bold">
                  {ui.shgDashboard.saveContribBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Payout Modal */}
      {payoutModalMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-sand-200 space-y-4">
            <h3 className="font-bold text-lg text-forest-950">{ui.shgDashboard.payoutConfirmTitle}</h3>
            <p className="text-xs text-charcoal-600">
              {ui.shgDashboard.payoutConfirmSub} <strong>{payoutModalMember.name}</strong> (₹{payoutModalMember.totalEarningsShare})
            </p>
            <div className="flex gap-2">
              <button onClick={() => setPayoutModalMember(null)} className="w-1/2 py-2.5 rounded-xl border border-sand-300 text-xs font-semibold text-charcoal-600">
                {ui.common.cancel}
              </button>
              <button onClick={() => handleDisbursePayout(payoutModalMember)} className="w-1/2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold">
                {ui.shgDashboard.confirmPayoutBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Member Modal */}
      {showAddMemberModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-sand-200">
            <h3 className="font-bold text-lg text-forest-950 mb-4">{ui.shgDashboard.addMemberTitle}</h3>
            <form onSubmit={handleCreateMember} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.shgDashboard.memberNameLabel}</label>
                <input type="text" required value={newMemberName} onChange={(e) => setNewMemberName(e.target.value)} className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300" />
              </div>
              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.shgDashboard.roleLabel}</label>
                <input type="text" value={newMemberRole} onChange={(e) => setNewMemberRole(e.target.value)} className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300" />
              </div>
              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.shgDashboard.phoneLabel}</label>
                <input type="tel" value={newMemberPhone} onChange={(e) => setNewMemberPhone(e.target.value)} className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300" />
              </div>
              <div>
                <label className="font-bold text-charcoal-800 block mb-1">{ui.shgDashboard.skillLabel}</label>
                <input type="text" value={newMemberSkill} onChange={(e) => setNewMemberSkill(e.target.value)} className="w-full px-3 py-2 bg-sand-50 rounded-xl border border-sand-300" />
              </div>
              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setShowAddMemberModal(false)} className="w-1/2 py-2.5 rounded-xl border border-sand-300 font-semibold text-charcoal-600">
                  {ui.common.cancel}
                </button>
                <button type="submit" className="w-1/2 py-2.5 rounded-xl bg-forest-800 text-white font-bold">
                  {ui.shgDashboard.saveMemberBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
