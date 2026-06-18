import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { colors } from '../../constants/colors';
import { KairosButton } from '../ui/KairosButton';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  error: Error | null;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error) {
    // Hook for Crashlytics / analytics (Phase 5).
    // eslint-disable-next-line no-console
    console.error('Kairos ErrorBoundary caught:', error);
  }

  reset = () => this.setState({ error: null });

  render() {
    if (this.state.error) {
      return (
        <View
          style={{
            flex: 1,
            backgroundColor: colors.background,
            padding: 24,
            justifyContent: 'center',
            gap: 16,
          }}
        >
          <Text style={{ color: colors.text.primary, fontSize: 22, fontWeight: '700' }}>
            Something went wrong
          </Text>
          <Text style={{ color: colors.text.secondary, fontSize: 14 }}>
            An unexpected error occurred. You can try again — your data is safe in Firestore.
          </Text>
          <ScrollView
            style={{
              maxHeight: 160,
              backgroundColor: colors.surface1,
              borderRadius: 10,
              borderWidth: 1,
              borderColor: colors.border,
              padding: 12,
            }}
          >
            <Text style={{ color: colors.status.error, fontSize: 12, fontFamily: 'monospace' }}>
              {this.state.error.message}
            </Text>
          </ScrollView>
          <KairosButton title="Try again" onPress={this.reset} />
        </View>
      );
    }
    return this.props.children;
  }
}
