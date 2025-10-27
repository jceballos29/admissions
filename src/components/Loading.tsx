import React from 'react';

const Loading: React.FC<{ message?: string }> = ({
	message = 'Cargando...',
}) => {
	return (
		<div
			style={{
				display: 'flex',
				height: '100vh',
				alignItems: 'center',
				justifyContent: 'center',
			}}
		>
			<div style={{ textAlign: 'center' }}>
				<div style={{ fontSize: 24, marginBottom: 8 }}>{message}</div>
				<div
					style={{
						width: 40,
						height: 40,
						margin: '0 auto',
						borderRadius: '50%',
						border: '4px solid #ccc',
						borderTopColor: '#1890ff',
						animation: 'spin 1s linear infinite',
					}}
				/>
				<style>{`@keyframes spin { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }`}</style>
			</div>
		</div>
	);
};

export default Loading;
