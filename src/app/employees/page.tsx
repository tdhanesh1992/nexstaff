'use client';

import { useState, useEffect } from 'react';
import EmployeeTable from '@/components/employees/EmployeeTable';
import EmployeeModal from '@/components/employees/EmployeeModal';
import { Employee, Department, Designation } from '@/types';
import { useUserRole } from '@/lib/role-context';

export default function EmployeesPage() {
  const { currentRole } = useUserRole();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [designations, setDesignations] = useState<Designation[]>([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [empRes, deptRes] = await Promise.all([
        fetch('/api/employees').then((r) => r.json()),
        fetch('/api/departments').then((r) => r.json()),
      ]);

      setEmployees(empRes);
      setDepartments(deptRes.departments || []);
      setDesignations(deptRes.designations || []);
    } catch (err) {
      console.error('Failed to load employee data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenAdd = () => {
    setEditingEmployee(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (emp: Employee) => {
    setEditingEmployee(emp);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">Employee Directory & Roles</h1>
          <p className="text-xs text-slate-400 mt-1">
            Search personnel, edit designations, update employment status, and manage team members.
          </p>
        </div>
      </div>

      {/* Main Table */}
      {loading ? (
        <div className="py-20 text-center text-slate-400 text-xs">
          Loading employee directory from PostgreSQL database...
        </div>
      ) : (
        <EmployeeTable
          employees={employees}
          departments={departments}
          currentRole={currentRole}
          onOpenAddModal={handleOpenAdd}
          onOpenEditModal={handleOpenEdit}
        />
      )}

      {/* Add / Edit Employee Modal */}
      <EmployeeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={fetchData}
        departments={departments}
        designations={designations}
        currentRole={currentRole}
        editEmployee={editingEmployee}
      />
    </div>
  );
}
