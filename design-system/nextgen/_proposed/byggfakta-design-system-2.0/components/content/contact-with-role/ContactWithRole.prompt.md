One person with a role and copyable contact details — the block inside the contact variants of `CompanyCard` and `ProjectCard`, and stacked in the contacts dialog.

```jsx
<ContactWithRole contact={{ firstName: 'Jane', lastName: 'Doe', role: 'Project Manager', email: 'jane.doe@example.com', phone: '+46701234567' }} />
```

Renders nothing unless the person has a name **and** a phone or email — the source's `hasDisplayableContactInfo` rule. Missing role reads "No role assigned".

48px info-blue avatar with initials, name over role, then phone and email each paired with a `CopyButton`. Copy clicks stop propagation so the block can live inside a linked card.

For several people with a "Show all contacts" button, use `ContactSection`.
