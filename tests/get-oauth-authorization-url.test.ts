import { describe, expect, it } from 'vitest';
import { getOAuthAuthorizationUrl } from '@/utils/get-oauth-authorization-url';

describe('getOAuthAuthorizationUrl', () => {
  it('passes the project to preselect', () => {
    const url = new URL(getOAuthAuthorizationUrl({ clientId: 'c', projectId: '_a123' }));

    expect(url.pathname).toBe('/oauth/authorize');
    expect(url.searchParams.get('project_id')).toBe('_a123');
  });

  it('sends no project_id without a project', () => {
    const url = new URL(getOAuthAuthorizationUrl({ clientId: 'c', projectId: '' }));

    expect(url.searchParams.has('project_id')).toBe(false);
  });
});
