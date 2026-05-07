import { useCallback, useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Download, FileSpreadsheet, Plus } from 'lucide-react';
import { api } from '../../api/client';
import { AppShell } from '../../layouts/AppShell';
import { SectionCard } from '../../components/SectionCard';
import { StatCard } from '../../components/StatCard';
import { DataTable } from '../../components/DataTable';

export function AdminDashboard() {
  const [summary, setSummary] = useState({ metrics: {}, trends: [] });
  const [reportsData, setReportsData] = useState({ reports: [], pagination: {} });
  const [centers, setCenters] = useState([]);
  const [groups, setGroups] = useState([]);
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({ centerId: '', month: '', year: '' });
  const [forms, setForms] = useState({
    center: { name: '', village: '', block: '', groupId: '' },
    group: { name: '', village: '', block: '', description: '' },
    worker: { name: '', mobile: '', centerId: '', assignedCenterIds: [] },
    admin: { name: '', mobile: '', password: '' }
  });

  const loadData = useCallback(async () => {
    const [summaryRes, reportsRes, centersRes, groupsRes, usersRes] = await Promise.all([
      api.get('/reports/dashboard-summary'),
      api.get('/reports', { params: { ...filters, limit: 8 } }),
      api.get('/centers'),
      api.get('/groups'),
      api.get('/users')
    ]);

    setSummary(summaryRes.data);
    setReportsData(reportsRes.data);
    setCenters(centersRes.data.centers);
    setGroups(groupsRes.data.groups);
    setUsers(usersRes.data.users);
  }, [filters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function createEntity(endpoint, payload) {
    await api.post(endpoint, payload);
    await loadData();
  }

  async function removeEntity(endpoint) {
    await api.delete(endpoint);
    await loadData();
  }

  function downloadFile(endpoint, filename) {
    api.get(endpoint, { params: filters, responseType: 'blob' }).then((response) => {
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
    });
  }

  return (
    <AppShell
      title="प्रशासक डॅशबोर्ड"
      subtitle="अहवाल, केंद्रे, गट आणि वापरकर्ते व्यवस्थापन"
      actions={
        <>
          <button
            type="button"
            onClick={() => downloadFile('/reports/export/pdf', 'sankalan-reports.pdf')}
            className="inline-flex items-center gap-2 rounded-2xl bg-brand-600 px-4 py-3 text-sm font-medium text-white"
          >
            <Download size={16} />
            PDF
          </button>
          <button
            type="button"
            onClick={() => downloadFile('/reports/export/excel', 'sankalan-reports.xlsx')}
            className="inline-flex items-center gap-2 rounded-2xl bg-ink px-4 py-3 text-sm font-medium text-white"
          >
            <FileSpreadsheet size={16} />
            Excel
          </button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard title="एकूण अहवाल" value={summary.metrics.totalReports || 0} hint="सबमिट केलेले फॉर्म" />
          <StatCard title="एकूण केंद्रे" value={summary.metrics.totalCenters || 0} hint="नोंदणीकृत केंद्रे" />
          <StatCard title="एकूण सेविका" value={summary.metrics.totalWorkers || 0} hint="सक्रिय कामगार" />
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
          <SectionCard title="मासिक ट्रेंड" subtitle="महिन्यानुसार अहवाल संख्या">
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={summary.trends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="label" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="reports" fill="#2f8d78" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>

          <SectionCard title="फिल्टर" subtitle="केंद्र, महिना, वर्ष">
            <div className="space-y-3">
              <select
                value={filters.centerId}
                onChange={(event) => setFilters((current) => ({ ...current, centerId: event.target.value }))}
                className="h-12 w-full rounded-2xl border border-slate-200 px-4"
              >
                <option value="">सर्व केंद्रे</option>
                {centers.map((center) => (
                  <option key={center._id} value={center._id}>
                    {center.name}
                  </option>
                ))}
              </select>
              <input
                type="number"
                placeholder="महिना"
                value={filters.month}
                onChange={(event) => setFilters((current) => ({ ...current, month: event.target.value }))}
                className="h-12 w-full rounded-2xl border border-slate-200 px-4"
              />
              <input
                type="number"
                placeholder="वर्ष"
                value={filters.year}
                onChange={(event) => setFilters((current) => ({ ...current, year: event.target.value }))}
                className="h-12 w-full rounded-2xl border border-slate-200 px-4"
              />
            </div>
          </SectionCard>
        </div>

        <SectionCard title="अहवाल" subtitle="ताजे आणि फिल्टर केलेले अहवाल">
          <DataTable
            columns={[
              { key: 'centerId', label: 'केंद्र', render: (row) => row.centerId?.name || '-' },
              { key: 'month', label: 'महिना' },
              { key: 'year', label: 'वर्ष' },
              { key: 'submittedBy', label: 'सेविका', render: (row) => row.submittedBy?.name || '-' },
              {
                key: 'submittedAt',
                label: 'दिनांक',
                render: (row) => new Date(row.submittedAt).toLocaleDateString('mr-IN')
              }
            ]}
            rows={reportsData.reports}
          />
        </SectionCard>

        <div className="grid gap-4 xl:grid-cols-2">
          <EntityForm
            title="नवीन केंद्र"
            fields={[
              { key: 'name', label: 'केंद्र नाव' },
              { key: 'village', label: 'गाव' },
              { key: 'block', label: 'ब्लॉक' }
            ]}
            values={forms.center}
            onChange={(key, value) => setForms((current) => ({ ...current, center: { ...current.center, [key]: value } }))}
            extraField={
              <select
                value={forms.center.groupId}
                onChange={(event) => setForms((current) => ({ ...current, center: { ...current.center, groupId: event.target.value } }))}
                className="h-12 w-full rounded-2xl border border-slate-200 px-4"
              >
                <option value="">गट निवडा</option>
                {groups.map((group) => (
                  <option key={group._id} value={group._id}>
                    {group.name}
                  </option>
                ))}
              </select>
            }
            onSubmit={() => createEntity('/centers', forms.center)}
          />

          <EntityForm
            title="नवीन गट"
            fields={[
              { key: 'name', label: 'गट नाव' },
              { key: 'village', label: 'गाव' },
              { key: 'block', label: 'ब्लॉक' },
              { key: 'description', label: 'वर्णन' }
            ]}
            values={forms.group}
            onChange={(key, value) => setForms((current) => ({ ...current, group: { ...current.group, [key]: value } }))}
            onSubmit={() => createEntity('/groups', forms.group)}
          />
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          <EntityForm
            title="नवीन सेविका"
            fields={[
              { key: 'name', label: 'नाव' },
              { key: 'mobile', label: 'मोबाईल' }
            ]}
            values={forms.worker}
            onChange={(key, value) => setForms((current) => ({ ...current, worker: { ...current.worker, [key]: value } }))}
            extraField={
              <select
                value={forms.worker.centerId}
                onChange={(event) =>
                  setForms((current) => ({
                    ...current,
                    worker: {
                      ...current.worker,
                      centerId: event.target.value,
                      assignedCenterIds: event.target.value ? [event.target.value] : []
                    }
                  }))
                }
                className="h-12 w-full rounded-2xl border border-slate-200 px-4"
              >
                <option value="">केंद्र निवडा</option>
                {centers.map((center) => (
                  <option key={center._id} value={center._id}>
                    {center.name}
                  </option>
                ))}
              </select>
            }
            onSubmit={() => createEntity('/users/workers', forms.worker)}
          />

          <EntityForm
            title="नवीन प्रशासक"
            fields={[
              { key: 'name', label: 'नाव' },
              { key: 'mobile', label: 'मोबाईल' },
              { key: 'password', label: 'पासवर्ड', type: 'password' }
            ]}
            values={forms.admin}
            onChange={(key, value) => setForms((current) => ({ ...current, admin: { ...current.admin, [key]: value } }))}
            onSubmit={() => createEntity('/users/admins', forms.admin)}
          />
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          <SectionCard title="केंद्रे" subtitle="सध्याची केंद्र यादी">
            <DataTable
              columns={[
                { key: 'name', label: 'नाव' },
                { key: 'village', label: 'गाव' },
                { key: 'block', label: 'ब्लॉक' },
                { key: 'groupId', label: 'गट', render: (row) => row.groupId?.name || '-' },
                {
                  key: 'delete',
                  label: 'कृती',
                  render: (row) => (
                    <button
                      type="button"
                      onClick={() => removeEntity(`/centers/${row._id}`)}
                      className="rounded-xl bg-red-50 px-3 py-2 text-red-600"
                    >
                      डिलीट
                    </button>
                  )
                }
              ]}
              rows={centers}
            />
          </SectionCard>

          <SectionCard title="वापरकर्ते" subtitle="कामगार आणि प्रशासक">
            <DataTable
              columns={[
                { key: 'name', label: 'नाव' },
                { key: 'mobile', label: 'मोबाईल' },
                { key: 'role', label: 'भूमिका' },
                { key: 'centerId', label: 'केंद्र', render: (row) => row.centerId?.name || '-' },
                {
                  key: 'delete',
                  label: 'कृती',
                  render: (row) => (
                    <button
                      type="button"
                      onClick={() => removeEntity(`/users/${row._id}`)}
                      className="rounded-xl bg-red-50 px-3 py-2 text-red-600"
                    >
                      डिलीट
                    </button>
                  )
                }
              ]}
              rows={users}
            />
          </SectionCard>
        </div>

        <SectionCard title="गट" subtitle="गाव किंवा ब्लॉकनुसार गट व्यवस्थापन">
          <DataTable
            columns={[
              { key: 'name', label: 'गट' },
              { key: 'village', label: 'गाव' },
              { key: 'block', label: 'ब्लॉक' },
              { key: 'description', label: 'वर्णन' },
              {
                key: 'delete',
                label: 'कृती',
                render: (row) => (
                  <button
                    type="button"
                    onClick={() => removeEntity(`/groups/${row._id}`)}
                    className="rounded-xl bg-red-50 px-3 py-2 text-red-600"
                  >
                    डिलीट
                  </button>
                )
              }
            ]}
            rows={groups}
          />
        </SectionCard>
      </div>
    </AppShell>
  );
}

function EntityForm({ title, fields, values, onChange, onSubmit, extraField }) {
  return (
    <SectionCard
      title={title}
      subtitle="जलद माहिती जोडा"
      action={
        <button
          type="button"
          onClick={onSubmit}
          className="inline-flex items-center gap-2 rounded-2xl bg-brand-600 px-4 py-2 text-sm font-medium text-white"
        >
          <Plus size={16} />
          जतन करा
        </button>
      }
    >
      <div className="space-y-3">
        {fields.map((field) => (
          <input
            key={field.key}
            type={field.type || 'text'}
            value={values[field.key] || ''}
            onChange={(event) => onChange(field.key, event.target.value)}
            placeholder={field.label}
            className="h-12 w-full rounded-2xl border border-slate-200 px-4"
          />
        ))}
        {extraField}
      </div>
    </SectionCard>
  );
}
