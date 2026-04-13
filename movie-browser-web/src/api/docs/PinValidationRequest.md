# PinValidationRequest

Request payload for validating a user PIN

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**userId** | **string** | ID of the user to validate PIN for | [default to undefined]
**pin** | **string** | 4-digit numeric PIN to validate | [default to undefined]

## Example

```typescript
import { PinValidationRequest } from './api';

const instance: PinValidationRequest = {
    userId,
    pin,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
