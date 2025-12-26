import React, { CSSProperties } from 'react';
import { PageLayout } from '../components/templates/PageLayout';
import { ProtectedRoute } from '../components/organisms/ProtectedRoute';
import { Card } from '../components/molecules/Card';
import { Heading, Paragraph } from '../components/atoms/Typography';
import { useTranslation } from '../i18n/translations';
import { useAuth } from '../hooks/useAuth';

export const DashboardPage: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useAuth();

  const greetingStyle: CSSProperties = {
    marginBottom: 'var(--space-xl)',
  };

  const statsGridStyle: CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: 'var(--space-lg)',
  };

  const statCardStyle: CSSProperties = {
    textAlign: 'center',
    padding: 'var(--space-xl)',
  };

  const statNumberStyle: CSSProperties = {
    fontSize: 'var(--font-size-3xl)',
    fontWeight: 'var(--font-weight-bold)',
    color: 'var(--color-interactive-primary)',
    marginBottom: 'var(--space-sm)',
  };

  return (
    <ProtectedRoute>
      <PageLayout>
        <div style={greetingStyle}>
          <Heading level={2}>
            {t('auth.welcome', { name: user?.name || user?.email || 'User' })}
          </Heading>
          <Paragraph color="secondary" size="lg">
            {t('pages.dashboard.greeting')}
          </Paragraph>
        </div>

        <Heading level={3} style={{ marginBottom: 'var(--space-lg)' }}>
          {t('pages.dashboard.stats')}
        </Heading>

        <div style={statsGridStyle}>
          <Card>
            <div style={statCardStyle}>
              <div style={statNumberStyle}>0</div>
              <Paragraph color="secondary">Matches Played</Paragraph>
            </div>
          </Card>

          <Card>
            <div style={statCardStyle}>
              <div style={statNumberStyle}>0%</div>
              <Paragraph color="secondary">Win Rate</Paragraph>
            </div>
          </Card>

          <Card>
            <div style={statCardStyle}>
              <div style={statNumberStyle}>0</div>
              <Paragraph color="secondary">Hours Played</Paragraph>
            </div>
          </Card>

          <Card>
            <div style={statCardStyle}>
              <div style={statNumberStyle}>0</div>
              <Paragraph color="secondary">Goals Achieved</Paragraph>
            </div>
          </Card>
        </div>
      </PageLayout>
    </ProtectedRoute>
  );
};
