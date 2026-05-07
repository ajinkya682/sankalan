import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { api } from '../../api/client';
import { NumberStepper } from '../../components/NumberStepper';
import { ProgressBar } from '../../components/ProgressBar';
import { SectionCard } from '../../components/SectionCard';
import { AppShell } from '../../layouts/AppShell';
import { useAuth } from '../../context/AuthContext';
import { emptyReportData, monthLabels, reportSections } from '../../utils/constants';

export function WorkerDashboard() {
  const { user } = useAuth();
  const [centers, setCenters] = useState([]);
  const [selectedCenter, setSelectedCenter] = useState('');
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [formData, setFormData] = useState(emptyReportData);
  const [status, setStatus] = useState('');

  useEffect(() => {
    api.get('/centers').then((response) => {
      setCenters(response.data.centers);
      const ids = [
        ...(user?.assignedCenterIds?.map((center) => center._id || center.id) || []),
        ...(user?.centerId ? [user.centerId._id || user.centerId.id] : [])
      ];
      const initialCenter = response.data.centers.find((center) => ids.includes(center._id));
      if (initialCenter) {
        setSelectedCenter(initialCenter._id);
      }
    });
  }, [user]);

  const assignedIds = [
    ...(user?.assignedCenterIds?.map((center) => center._id || center.id) || []),
    ...(user?.centerId ? [user.centerId._id || user.centerId.id] : [])
  ];

  const visibleCenters = centers.filter((center) => assignedIds.includes(center._id));

  const completedSteps = useMemo(() => {
    const groupsCompleted = reportSections.filter((section) => {
      const row = formData[section.key];
      return row.girls >= 0 && row.boys >= 0;
    }).length;
    return groupsCompleted + (selectedCenter ? 1 : 0) + (month && year ? 1 : 0);
  }, [formData, month, selectedCenter, year]);

  async function submitReport() {
    try {
      await api.post('/reports', {
        centerId: selectedCenter,
        month,
        year,
        data: formData
      });
      setStatus('अहवाल यशस्वीरीत्या सबमिट झाला.');
    } catch (error) {
      setStatus(error.response?.data?.message || 'अहवाल सबमिट करण्यात अडचण आली.');
    }
  }

  return (
    <AppShell title="मासिक फॉर्म भरा" subtitle="मोठे इनपुट, सोपी भाषा आणि जलद सबमिट">
      <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-4">
          <ProgressBar current={completedSteps} total={reportSections.length + 2} />

          <SectionCard title="केंद्र निवडा" subtitle="आपल्याला नेमलेले केंद्र निवडा">
            <select
              value={selectedCenter}
              onChange={(event) => setSelectedCenter(event.target.value)}
              className="h-14 w-full rounded-2xl border border-slate-200 px-4"
            >
              <option value="">केंद्र निवडा</option>
              {visibleCenters.map((center) => (
                <option key={center._id} value={center._id}>
                  {center.name} - {center.village}
                </option>
              ))}
            </select>
          </SectionCard>

          <SectionCard title="महिना आणि वर्ष" subtitle="योग्य महिन्याची नोंद निवडा">
            <div className="grid grid-cols-2 gap-4">
              <select
                value={month}
                onChange={(event) => setMonth(Number(event.target.value))}
                className="h-14 rounded-2xl border border-slate-200 px-4"
              >
                {monthLabels.map((label, index) => (
                  <option key={label} value={index + 1}>
                    {label}
                  </option>
                ))}
              </select>
              <input
                type="number"
                value={year}
                onChange={(event) => setYear(Number(event.target.value))}
                className="h-14 rounded-2xl border border-slate-200 px-4"
              />
            </div>
          </SectionCard>

          {reportSections.map((section) => (
            <SectionCard key={section.key} title={section.label} subtitle="मुली आणि मुलगे यांची संख्या भरा">
              <div className="grid gap-3 sm:grid-cols-2">
                <NumberStepper
                  label="मुली"
                  value={formData[section.key].girls}
                  onChange={(value) =>
                    setFormData((current) => ({
                      ...current,
                      [section.key]: { ...current[section.key], girls: value }
                    }))
                  }
                />
                <NumberStepper
                  label="मुलगे"
                  value={formData[section.key].boys}
                  onChange={(value) =>
                    setFormData((current) => ({
                      ...current,
                      [section.key]: { ...current[section.key], boys: value }
                    }))
                  }
                />
              </div>
            </SectionCard>
          ))}

          <SectionCard title="अतिरिक्त माहिती" subtitle="गर्भवती महिला आणि स्तनदा माता">
            <div className="grid gap-3 sm:grid-cols-2">
              <NumberStepper
                label="गर्भवती महिला"
                value={formData.pregnantWomen}
                onChange={(value) => setFormData((current) => ({ ...current, pregnantWomen: value }))}
              />
              <NumberStepper
                label="स्तनदा माता"
                value={formData.lactatingMothers}
                onChange={(value) => setFormData((current) => ({ ...current, lactatingMothers: value }))}
              />
            </div>
          </SectionCard>
        </div>

        <div className="space-y-4">
          <SectionCard title="सबमिट करा" subtitle="अहवाल तपासा आणि पाठवा">
            <button
              type="button"
              onClick={submitReport}
              className="w-full rounded-2xl bg-brand-600 px-4 py-4 text-lg font-semibold text-white"
            >
              अहवाल सबमिट करा
            </button>

            {status ? (
              <div className={`mt-4 flex items-center gap-3 rounded-2xl p-4 ${status.includes('यशस्वी') ? 'bg-brand-50 text-brand-800' : 'bg-red-50 text-red-700'}`}>
                <CheckCircle2 size={20} />
                <span>{status}</span>
              </div>
            ) : null}
          </SectionCard>

          <SectionCard title="जलद मदत" subtitle="कमी तांत्रिक वापरकर्त्यांसाठी सोपी पद्धत">
            <div className="space-y-3 text-sm text-slate-600">
              <p>1. आधी केंद्र आणि महिना निवडा.</p>
              <p>2. प्रत्येक संख्येसाठी + आणि - बटण वापरा.</p>
              <p>3. शेवटी अहवाल सबमिट करा.</p>
            </div>
          </SectionCard>
        </div>
      </div>
    </AppShell>
  );
}
