package io.github.xjesusx0.moviebrowser.users.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(name = "PinValidationResponse", description = "Response for PIN validation")
public record PinValidationResponse(

        @Schema(description = "Whether the PIN is valid", example = "true")
        boolean valid,

        @Schema(description = "Whether the user has a PIN configured", example = "true")
        boolean hasPin
) {}
