import React, { CSSProperties } from 'react';
import { PageLayout } from '../components/templates/PageLayout';
import { Card } from '../components/molecules/Card';
import { Heading, Paragraph } from '../components/atoms/Typography';
import { Button } from '../components/atoms/Button';
import { useTranslation } from '../i18n/translations';
import { useAuth } from '../hooks/useAuth';

export const HomePage: React.FC = () => {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuth();

  const heroStyle: CSSProperties = {
    textAlign: 'center',
    marginBottom: 'var(--space-2xl)',
  };

  const cardsContainerStyle: CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: 'var(--space-lg)',
    marginTop: 'var(--space-xl)',
  };

  const buttonContainerStyle: CSSProperties = {
    display: 'flex',
    justifyContent: 'center',
    gap: 'var(--space-md)',
    marginTop: 'var(--space-lg)',
  };

  return (
    <PageLayout>
      <div style={heroStyle}>
        <Heading level={1}>{t('pages.home.title')}</Heading>
        <div style={{ marginTop: 'var(--space-md)' }}>
          <Heading level={3} color="secondary">{t('pages.home.subtitle')}</Heading>
        </div>
        <div style={{ marginTop: 'var(--space-md)' }}>
          <Paragraph color="secondary">{t('pages.home.description')}</Paragraph>
        </div>

        {!isAuthenticated && (
          <div style={buttonContainerStyle}>
            <Button variant="primary" size="lg">
              {t('common.buttons.getStarted')}
            </Button>
            <Button variant="secondary" size="lg">
              {t('common.buttons.learnMore')}
            </Button>
          </div>
        )}
      </div>

      <div style={cardsContainerStyle}>
        <Card
          header={<Heading level={4}>Track Matches</Heading>}
        >
          <Paragraph>
            Record every match you play with detailed statistics and insights.
          </Paragraph>
        </Card>

        <Card
          header={<Heading level={4}>Analyze Performance</Heading>}
        >
          <Paragraph>
            View comprehensive analytics and track your improvement over time.
          </Paragraph>
        </Card>

        <Card
          header={<Heading level={4}>Set Goals</Heading>}
        >
          <Paragraph>
            Create personalized goals and milestones for your tennis journey.
          </Paragraph>
        </Card>
      </div>
    </PageLayout>
  );
};
