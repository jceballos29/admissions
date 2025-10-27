import React from 'react';
import * as authService from '../services';
import type { Patient, Admission, Contract } from '../types';
import { Divider, Spin, Table, type TableProps } from 'antd';
import { formatFullName } from '../utils';

interface Props {
	onLogout: () => void;
}

interface AdmissionDataType {
	key: string;
	number: number;
	authorization: string;
	checkInTime: Date;
	checkOutTime: Date;
	patient: PatientDataType;
	contract: ContractDataType;
}

interface PatientDataType {
	key: string;
	fullName: string;
	identification: string;
}
interface ContractDataType {
	key: string;
	name: string;
	number: string;
}

const AuthenticatedArea: React.FC<Props> = () => {
	// const auth = useAppSelector((s) => s.auth);

	const admissionAdapter = (a: Admission[]): AdmissionDataType[] => {
		const result = a.map((admission) => ({
			key: admission.id,
			number: admission.number,
			authorization: admission.authorization,
			checkInTime: new Date(admission.checkInTime),
			checkOutTime: new Date(admission.checkOutTime),
			patient: {
				key: admission.patient.id,
				fullName: formatFullName(admission.patient),
				identification: admission.patient.identification,
			},
			contract: {
				key: admission.contract.id,
				name: admission.contract.name,
				number: admission.contract.number,
			},
		}));
		return result;
	};

	const patientAdapter = (p: Patient[]): PatientDataType[] => {
		const result = p.map((patient) => ({
			key: patient.id,
			fullName: formatFullName(patient),
			identification: patient.identification,
		}));
		return result;
	};

	const contractAdapter = (c: Contract[]): ContractDataType[] => {
		const result = c.map((contract) => ({
			key: contract.id,
			name: contract.name,
			number: contract.number,
		}));
		return result;
	};

	const [patients, setPatients] = React.useState<PatientDataType[]>(
		[],
	);

	const [admissions, setAdmission] = React.useState<
		AdmissionDataType[]
	>([]);
	const [contracts, setContracts] = React.useState<
		ContractDataType[]
	>([]);

	const [loading, setLoading] = React.useState<boolean>(false);
	const [error, setError] = React.useState<string | null>(null);

	React.useEffect(() => {
		let mounted = true;

		const load = async () => {
			setLoading(true);
			setError(null);
			try {
				// 1) Get patients
				const p = await authService.getPatients();
				if (!mounted) return;
				setPatients(patientAdapter(p.data));

				const c = await authService.getContracts();
				if (!mounted) return;
				setContracts(contractAdapter(c.data));

				const a = await authService.getAdmissions();
				if (!mounted) return;
				setAdmission(admissionAdapter(a.data));
			} catch (err) {
				console.error('Failed loading patients/admissions', err);
				if (!mounted) return;
				const maybeErr = err as unknown;
				let message = String(maybeErr);
				if (maybeErr && typeof maybeErr === 'object') {
					const rec = maybeErr as Record<string, unknown>;
					if (typeof rec.message === 'string') message = rec.message;
				}
				setError(message);
			} finally {
				if (mounted) setLoading(false);
			}
		};

		load();

		return () => {
			mounted = false;
		};
	}, []);

	const columns: TableProps<AdmissionDataType>['columns'] = [
		{
			title: 'Número',
			dataIndex: 'number',
			key: 'number',
			sorter: (a, b) => a.number - b.number,
			sortDirections: ['ascend', 'descend'],
		},
		{
			title: 'Autorización',
			dataIndex: 'authorization',
			key: 'authorization',
		},
		{
			title: 'Ingreso',
			dataIndex: 'checkInTime',
			key: 'checkInTime',
			render: (date: Date) => date.toLocaleString(),
			sorter: (a, b) =>
				a.checkInTime.getTime() - b.checkInTime.getTime(),
			sortDirections: ['ascend', 'descend'],
		},
		{
			title: 'Egreso',
			dataIndex: 'checkOutTime',
			key: 'checkOutTime',
			render: (date: Date) => date.toLocaleString(),
			sorter: (a, b) =>
				a.checkOutTime.getTime() - b.checkOutTime.getTime(),
			sortDirections: ['ascend', 'descend'],
		},
		{
			title: 'Paciente',
			dataIndex: 'patient',
			key: 'patient',
			render: (patient: PatientDataType) => patient.fullName,
			sorter: (a, b) =>
				a.patient.fullName.localeCompare(b.patient.fullName),
			filters: patients.map((p) => ({
				text: p.fullName,
				value: p.fullName,
			})),
			onFilter: (value, record) =>
				record.patient.fullName.indexOf(value as string) === 0,
			sortDirections: ['ascend', 'descend'],
		},
		{
			title: 'Contrato',
			dataIndex: 'contract',
			key: 'contract',
			render: (contract: ContractDataType) => contract.name,
			sorter: (a, b) =>
				a.contract.name.localeCompare(b.contract.name),
			filters: contracts.map((c) => ({
				text: c.name,
				value: c.name,
			})),
			onFilter: (value, record) =>
				record.contract.name.indexOf(value as string) === 0,
			sortDirections: ['ascend', 'descend'],
		},
	];

	return (
		<div
			style={{
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'center',
				alignItems: 'center',
				width: '100vw',
				// height: '100vh',
			}}
		>
			<div
				style={{
					width: '100%',
					flexGrow: 1,
					// border: '1px solid #eee',
					// borderRadius: 8,
					// background: '#fafafa',
					// boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
					// overflow: 'hidden',
				}}
			>
				<Spin spinning={loading}>
					<div
						style={{
							padding: '24px 16px',
							overflow: 'auto',
							height: '100%',
						}}
					>
						{error && <p style={{ color: 'red' }}>{error}</p>}
						<h1>Admisiones</h1>
						<Divider />
						<Table<AdmissionDataType>
							columns={columns}
							dataSource={admissions}
							size='small'
						/>
					</div>
				</Spin>
			</div>
		</div>
	);
};

export default AuthenticatedArea;
