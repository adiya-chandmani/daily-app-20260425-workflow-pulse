import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('Workflow Pulse', () => {
  it('renders trend shortlist and default workflow', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /trend shortlist/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /AI workflow automation/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Customer support triage/i })).toBeInTheDocument();
  });

  it('switches templates and updates exported JSON', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /content repurposing engine/i }));
    expect(screen.getByText(/Trigger:/i)).toBeInTheDocument();
    expect(screen.getByText(/"title": "Content repurposing engine"/i)).toBeInTheDocument();
    expect(screen.getByText(/"trigger": "New webinar recording published"/i)).toBeInTheDocument();
  });
});
