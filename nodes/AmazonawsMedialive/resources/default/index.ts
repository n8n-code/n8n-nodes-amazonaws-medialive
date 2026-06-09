import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Accept Input Device Transfer",
					"value": "Accept Input Device Transfer",
					"action": "Accept Input Device Transfer",
					"description": "Accept an incoming input device transfer. The ownership of the device will transfer to your AWS account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/inputDevices/{{$parameter[\"inputDeviceId\"]}}/accept"
						}
					}
				},
				{
					"name": "Batch Delete",
					"value": "Batch Delete",
					"action": "Batch Delete",
					"description": "Starts delete of resources.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/batch/delete"
						}
					}
				},
				{
					"name": "Batch Start",
					"value": "Batch Start",
					"action": "Batch Start",
					"description": "Starts existing resources",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/batch/start"
						}
					}
				},
				{
					"name": "Batch Stop",
					"value": "Batch Stop",
					"action": "Batch Stop",
					"description": "Stops running resources",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/batch/stop"
						}
					}
				},
				{
					"name": "Batch Update Schedule",
					"value": "Batch Update Schedule",
					"action": "Batch Update Schedule",
					"description": "Update a channel schedule",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/prod/channels/{{$parameter[\"channelId\"]}}/schedule"
						}
					}
				},
				{
					"name": "Delete Schedule",
					"value": "Delete Schedule",
					"action": "Delete Schedule",
					"description": "Delete all schedule actions on a channel.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/prod/channels/{{$parameter[\"channelId\"]}}/schedule"
						}
					}
				},
				{
					"name": "Describe Schedule",
					"value": "Describe Schedule",
					"action": "Describe Schedule",
					"description": "Get a channel schedule",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/channels/{{$parameter[\"channelId\"]}}/schedule"
						}
					}
				},
				{
					"name": "Cancel Input Device Transfer",
					"value": "Cancel Input Device Transfer",
					"action": "Cancel Input Device Transfer",
					"description": "Cancel an input device transfer that you have requested.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/inputDevices/{{$parameter[\"inputDeviceId\"]}}/cancel"
						}
					}
				},
				{
					"name": "Claim Device",
					"value": "Claim Device",
					"action": "Claim Device",
					"description": "Send a request to claim an AWS Elemental device that you have purchased from a third-party vendor. After the request succeeds, you will own the device.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/claimDevice"
						}
					}
				},
				{
					"name": "Create Channel",
					"value": "Create Channel",
					"action": "Create Channel",
					"description": "Creates a new channel",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/channels"
						}
					}
				},
				{
					"name": "List Channels",
					"value": "List Channels",
					"action": "List Channels",
					"description": "Produces list of channels that have been created",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/channels"
						}
					}
				},
				{
					"name": "Create Input",
					"value": "Create Input",
					"action": "Create Input",
					"description": "Create an input",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/inputs"
						}
					}
				},
				{
					"name": "List Inputs",
					"value": "List Inputs",
					"action": "List Inputs",
					"description": "Produces list of inputs that have been created",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/inputs"
						}
					}
				},
				{
					"name": "Create Input Security Group",
					"value": "Create Input Security Group",
					"action": "Create Input Security Group",
					"description": "Creates a Input Security Group",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/inputSecurityGroups"
						}
					}
				},
				{
					"name": "List Input Security Groups",
					"value": "List Input Security Groups",
					"action": "List Input Security Groups",
					"description": "Produces a list of Input Security Groups for an account",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/inputSecurityGroups"
						}
					}
				},
				{
					"name": "Create Multiplex",
					"value": "Create Multiplex",
					"action": "Create Multiplex",
					"description": "Create a new multiplex.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/multiplexes"
						}
					}
				},
				{
					"name": "List Multiplexes",
					"value": "List Multiplexes",
					"action": "List Multiplexes",
					"description": "Retrieve a list of the existing multiplexes.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/multiplexes"
						}
					}
				},
				{
					"name": "Create Multiplex Program",
					"value": "Create Multiplex Program",
					"action": "Create Multiplex Program",
					"description": "Create a new program in the multiplex.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/multiplexes/{{$parameter[\"multiplexId\"]}}/programs"
						}
					}
				},
				{
					"name": "List Multiplex Programs",
					"value": "List Multiplex Programs",
					"action": "List Multiplex Programs",
					"description": "List the programs that currently exist for a specific multiplex.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/multiplexes/{{$parameter[\"multiplexId\"]}}/programs"
						}
					}
				},
				{
					"name": "Create Partner Input",
					"value": "Create Partner Input",
					"action": "Create Partner Input",
					"description": "Create a partner input",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/inputs/{{$parameter[\"inputId\"]}}/partners"
						}
					}
				},
				{
					"name": "Create Tags",
					"value": "Create Tags",
					"action": "Create Tags",
					"description": "Create tags for a resource",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/tags/{{$parameter[\"resource-arn\"]}}"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Produces list of tags that have been created for a resource",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/tags/{{$parameter[\"resource-arn\"]}}"
						}
					}
				},
				{
					"name": "Delete Channel",
					"value": "Delete Channel",
					"action": "Delete Channel",
					"description": "Starts deletion of channel. The associated outputs are also deleted.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/prod/channels/{{$parameter[\"channelId\"]}}"
						}
					}
				},
				{
					"name": "Describe Channel",
					"value": "Describe Channel",
					"action": "Describe Channel",
					"description": "Gets details about a channel",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/channels/{{$parameter[\"channelId\"]}}"
						}
					}
				},
				{
					"name": "Update Channel",
					"value": "Update Channel",
					"action": "Update Channel",
					"description": "Updates a channel.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/prod/channels/{{$parameter[\"channelId\"]}}"
						}
					}
				},
				{
					"name": "Delete Input",
					"value": "Delete Input",
					"action": "Delete Input",
					"description": "Deletes the input end point",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/prod/inputs/{{$parameter[\"inputId\"]}}"
						}
					}
				},
				{
					"name": "Describe Input",
					"value": "Describe Input",
					"action": "Describe Input",
					"description": "Produces details about an input",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/inputs/{{$parameter[\"inputId\"]}}"
						}
					}
				},
				{
					"name": "Update Input",
					"value": "Update Input",
					"action": "Update Input",
					"description": "Updates an input.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/prod/inputs/{{$parameter[\"inputId\"]}}"
						}
					}
				},
				{
					"name": "Delete Input Security Group",
					"value": "Delete Input Security Group",
					"action": "Delete Input Security Group",
					"description": "Deletes an Input Security Group",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/prod/inputSecurityGroups/{{$parameter[\"inputSecurityGroupId\"]}}"
						}
					}
				},
				{
					"name": "Describe Input Security Group",
					"value": "Describe Input Security Group",
					"action": "Describe Input Security Group",
					"description": "Produces a summary of an Input Security Group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/inputSecurityGroups/{{$parameter[\"inputSecurityGroupId\"]}}"
						}
					}
				},
				{
					"name": "Update Input Security Group",
					"value": "Update Input Security Group",
					"action": "Update Input Security Group",
					"description": "Update an Input Security Group's Whilelists.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/prod/inputSecurityGroups/{{$parameter[\"inputSecurityGroupId\"]}}"
						}
					}
				},
				{
					"name": "Delete Multiplex",
					"value": "Delete Multiplex",
					"action": "Delete Multiplex",
					"description": "Delete a multiplex. The multiplex must be idle.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/prod/multiplexes/{{$parameter[\"multiplexId\"]}}"
						}
					}
				},
				{
					"name": "Describe Multiplex",
					"value": "Describe Multiplex",
					"action": "Describe Multiplex",
					"description": "Gets details about a multiplex.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/multiplexes/{{$parameter[\"multiplexId\"]}}"
						}
					}
				},
				{
					"name": "Update Multiplex",
					"value": "Update Multiplex",
					"action": "Update Multiplex",
					"description": "Updates a multiplex.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/prod/multiplexes/{{$parameter[\"multiplexId\"]}}"
						}
					}
				},
				{
					"name": "Delete Multiplex Program",
					"value": "Delete Multiplex Program",
					"action": "Delete Multiplex Program",
					"description": "Delete a program from a multiplex.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/prod/multiplexes/{{$parameter[\"multiplexId\"]}}/programs/{{$parameter[\"programName\"]}}"
						}
					}
				},
				{
					"name": "Describe Multiplex Program",
					"value": "Describe Multiplex Program",
					"action": "Describe Multiplex Program",
					"description": "Get the details for a program in a multiplex.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/multiplexes/{{$parameter[\"multiplexId\"]}}/programs/{{$parameter[\"programName\"]}}"
						}
					}
				},
				{
					"name": "Update Multiplex Program",
					"value": "Update Multiplex Program",
					"action": "Update Multiplex Program",
					"description": "Update a program in a multiplex.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/prod/multiplexes/{{$parameter[\"multiplexId\"]}}/programs/{{$parameter[\"programName\"]}}"
						}
					}
				},
				{
					"name": "Delete Reservation",
					"value": "Delete Reservation",
					"action": "Delete Reservation",
					"description": "Delete an expired reservation.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/prod/reservations/{{$parameter[\"reservationId\"]}}"
						}
					}
				},
				{
					"name": "Describe Reservation",
					"value": "Describe Reservation",
					"action": "Describe Reservation",
					"description": "Get details for a reservation.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/reservations/{{$parameter[\"reservationId\"]}}"
						}
					}
				},
				{
					"name": "Update Reservation",
					"value": "Update Reservation",
					"action": "Update Reservation",
					"description": "Update reservation.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/prod/reservations/{{$parameter[\"reservationId\"]}}"
						}
					}
				},
				{
					"name": "Delete Tags",
					"value": "Delete Tags",
					"action": "Delete Tags",
					"description": "Removes tags for a resource",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/prod/tags/{{$parameter[\"resource-arn\"]}}#tagKeys"
						}
					}
				},
				{
					"name": "Describe Input Device",
					"value": "Describe Input Device",
					"action": "Describe Input Device",
					"description": "Gets the details for the input device",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/inputDevices/{{$parameter[\"inputDeviceId\"]}}"
						}
					}
				},
				{
					"name": "Update Input Device",
					"value": "Update Input Device",
					"action": "Update Input Device",
					"description": "Updates the parameters for the input device.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/prod/inputDevices/{{$parameter[\"inputDeviceId\"]}}"
						}
					}
				},
				{
					"name": "Describe Input Device Thumbnail",
					"value": "Describe Input Device Thumbnail",
					"action": "Describe Input Device Thumbnail",
					"description": "Get the latest thumbnail data for the input device.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/inputDevices/{{$parameter[\"inputDeviceId\"]}}/thumbnailData#accept"
						}
					}
				},
				{
					"name": "Describe Offering",
					"value": "Describe Offering",
					"action": "Describe Offering",
					"description": "Get details for an offering.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/offerings/{{$parameter[\"offeringId\"]}}"
						}
					}
				},
				{
					"name": "List Input Device Transfers",
					"value": "List Input Device Transfers",
					"action": "List Input Device Transfers",
					"description": "List input devices that are currently being transferred. List input devices that you are transferring from your AWS account or input devices that another AWS account is transferring to you.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/inputDeviceTransfers#transferType"
						}
					}
				},
				{
					"name": "List Input Devices",
					"value": "List Input Devices",
					"action": "List Input Devices",
					"description": "List input devices",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/inputDevices"
						}
					}
				},
				{
					"name": "List Offerings",
					"value": "List Offerings",
					"action": "List Offerings",
					"description": "List offerings available for purchase.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/offerings"
						}
					}
				},
				{
					"name": "List Reservations",
					"value": "List Reservations",
					"action": "List Reservations",
					"description": "List purchased reservations.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/prod/reservations"
						}
					}
				},
				{
					"name": "Purchase Offering",
					"value": "Purchase Offering",
					"action": "Purchase Offering",
					"description": "Purchase an offering and create a reservation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/offerings/{{$parameter[\"offeringId\"]}}/purchase"
						}
					}
				},
				{
					"name": "Reboot Input Device",
					"value": "Reboot Input Device",
					"action": "Reboot Input Device",
					"description": "Send a reboot command to the specified input device. The device will begin rebooting within a few seconds of sending the command. When the reboot is complete, the device’s connection status will change to connected.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/inputDevices/{{$parameter[\"inputDeviceId\"]}}/reboot"
						}
					}
				},
				{
					"name": "Reject Input Device Transfer",
					"value": "Reject Input Device Transfer",
					"action": "Reject Input Device Transfer",
					"description": "Reject the transfer of the specified input device to your AWS account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/inputDevices/{{$parameter[\"inputDeviceId\"]}}/reject"
						}
					}
				},
				{
					"name": "Start Channel",
					"value": "Start Channel",
					"action": "Start Channel",
					"description": "Starts an existing channel",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/channels/{{$parameter[\"channelId\"]}}/start"
						}
					}
				},
				{
					"name": "Start Input Device Maintenance Window",
					"value": "Start Input Device Maintenance Window",
					"action": "Start Input Device Maintenance Window",
					"description": "Start a maintenance window for the specified input device. Starting a maintenance window will give the device up to two hours to install software. If the device was streaming prior to the maintenance, it will resume streaming when the software is fully installed. Devices automatically install updates while they are powered on and their MediaLive channels are stopped. A maintenance window allows you to update a device without having to stop MediaLive channels that use the device. The device must remain powered on and connected to the internet for the duration of the maintenance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/inputDevices/{{$parameter[\"inputDeviceId\"]}}/startInputDeviceMaintenanceWindow"
						}
					}
				},
				{
					"name": "Start Multiplex",
					"value": "Start Multiplex",
					"action": "Start Multiplex",
					"description": "Start (run) the multiplex. Starting the multiplex does not start the channels. You must explicitly start each channel.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/multiplexes/{{$parameter[\"multiplexId\"]}}/start"
						}
					}
				},
				{
					"name": "Stop Channel",
					"value": "Stop Channel",
					"action": "Stop Channel",
					"description": "Stops a running channel",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/channels/{{$parameter[\"channelId\"]}}/stop"
						}
					}
				},
				{
					"name": "Stop Multiplex",
					"value": "Stop Multiplex",
					"action": "Stop Multiplex",
					"description": "Stops a running multiplex. If the multiplex isn't running, this action has no effect.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/multiplexes/{{$parameter[\"multiplexId\"]}}/stop"
						}
					}
				},
				{
					"name": "Transfer Input Device",
					"value": "Transfer Input Device",
					"action": "Transfer Input Device",
					"description": "Start an input device transfer to another AWS account. After you make the request, the other account must accept or reject the transfer.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/prod/inputDevices/{{$parameter[\"inputDeviceId\"]}}/transfer"
						}
					}
				},
				{
					"name": "Update Channel Class",
					"value": "Update Channel Class",
					"action": "Update Channel Class",
					"description": "Changes the class of the channel.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/prod/channels/{{$parameter[\"channelId\"]}}/channelClass"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /prod/inputDevices/{inputDeviceId}/accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Input Device Transfer"
					]
				}
			}
		},
		{
			"displayName": "Input Device ID",
			"name": "inputDeviceId",
			"required": true,
			"description": "The unique ID of the input device to accept. For example, hd-123456789abcdef.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Input Device Transfer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Input Device Transfer"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/batch/delete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete"
					]
				}
			}
		},
		{
			"displayName": "Channel Ids",
			"name": "channelIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Placeholder documentation for __listOf__string",
			"routing": {
				"send": {
					"property": "channelIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete"
					]
				}
			}
		},
		{
			"displayName": "Input Ids",
			"name": "inputIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Placeholder documentation for __listOf__string",
			"routing": {
				"send": {
					"property": "inputIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete"
					]
				}
			}
		},
		{
			"displayName": "Input Security Group Ids",
			"name": "inputSecurityGroupIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Placeholder documentation for __listOf__string",
			"routing": {
				"send": {
					"property": "inputSecurityGroupIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete"
					]
				}
			}
		},
		{
			"displayName": "Multiplex Ids",
			"name": "multiplexIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Placeholder documentation for __listOf__string",
			"routing": {
				"send": {
					"property": "multiplexIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/batch/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Start"
					]
				}
			}
		},
		{
			"displayName": "Channel Ids",
			"name": "channelIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Placeholder documentation for __listOf__string",
			"routing": {
				"send": {
					"property": "channelIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Start"
					]
				}
			}
		},
		{
			"displayName": "Multiplex Ids",
			"name": "multiplexIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Placeholder documentation for __listOf__string",
			"routing": {
				"send": {
					"property": "multiplexIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Start"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Start"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/batch/stop",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Stop"
					]
				}
			}
		},
		{
			"displayName": "Channel Ids",
			"name": "channelIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Placeholder documentation for __listOf__string",
			"routing": {
				"send": {
					"property": "channelIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Stop"
					]
				}
			}
		},
		{
			"displayName": "Multiplex Ids",
			"name": "multiplexIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Placeholder documentation for __listOf__string",
			"routing": {
				"send": {
					"property": "multiplexIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Stop"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Stop"
					]
				}
			}
		},
		{
			"displayName": "PUT /prod/channels/{channelId}/schedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Update Schedule"
					]
				}
			}
		},
		{
			"displayName": "Channel ID",
			"name": "channelId",
			"required": true,
			"description": "Id of the channel whose schedule is being updated.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Update Schedule"
					]
				}
			}
		},
		{
			"displayName": "Creates",
			"name": "creates",
			"type": "json",
			"default": "{\n  \"ScheduleActions\": [\n    {\n      \"ActionName\": {},\n      \"ScheduleActionSettings\": {},\n      \"ScheduleActionStartSettings\": {}\n    }\n  ]\n}",
			"description": "A list of schedule actions to create (in a request) or that have been created (in a response).",
			"routing": {
				"send": {
					"property": "creates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Update Schedule"
					]
				}
			}
		},
		{
			"displayName": "Deletes",
			"name": "deletes",
			"type": "json",
			"default": "{\n  \"ActionNames\": [\n    null\n  ]\n}",
			"description": "A list of schedule actions to delete.",
			"routing": {
				"send": {
					"property": "deletes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Update Schedule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Update Schedule"
					]
				}
			}
		},
		{
			"displayName": "DELETE /prod/channels/{channelId}/schedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schedule"
					]
				}
			}
		},
		{
			"displayName": "Channel ID",
			"name": "channelId",
			"required": true,
			"description": "Id of the channel whose schedule is being deleted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schedule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Schedule"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/channels/{channelId}/schedule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schedule"
					]
				}
			}
		},
		{
			"displayName": "Channel ID",
			"name": "channelId",
			"required": true,
			"description": "Id of the channel whose schedule is being updated.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schedule"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schedule"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schedule"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schedule"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schedule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Schedule"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/inputDevices/{inputDeviceId}/cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Input Device Transfer"
					]
				}
			}
		},
		{
			"displayName": "Input Device ID",
			"name": "inputDeviceId",
			"required": true,
			"description": "The unique ID of the input device to cancel. For example, hd-123456789abcdef.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Input Device Transfer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Input Device Transfer"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/claimDevice",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Claim Device"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Claim Device"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Claim Device"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/channels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Cdi Input Specification",
			"name": "cdiInputSpecification",
			"type": "json",
			"default": "{}",
			"description": "Placeholder documentation for CdiInputSpecification",
			"routing": {
				"send": {
					"property": "cdiInputSpecification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Channel Class",
			"name": "channelClass",
			"type": "options",
			"default": "STANDARD",
			"description": "A standard channel has two encoding pipelines and a single pipeline channel only has one.",
			"options": [
				{
					"name": "STANDARD",
					"value": "STANDARD"
				},
				{
					"name": "SINGLE PIPELINE",
					"value": "SINGLE_PIPELINE"
				}
			],
			"routing": {
				"send": {
					"property": "channelClass",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Destinations",
			"name": "destinations",
			"type": "json",
			"default": "[\n  {\n    \"MediaPackageSettings\": {},\n    \"MultiplexSettings\": {},\n    \"Settings\": {}\n  }\n]",
			"description": "Placeholder documentation for __listOfOutputDestination",
			"routing": {
				"send": {
					"property": "destinations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Encoder Settings",
			"name": "encoderSettings",
			"type": "json",
			"default": "{\n  \"AudioDescriptions\": [\n    {\n      \"AudioNormalizationSettings\": {},\n      \"AudioSelectorName\": {},\n      \"AudioType\": {},\n      \"AudioTypeControl\": {},\n      \"AudioWatermarkingSettings\": {},\n      \"CodecSettings\": {},\n      \"LanguageCode\": {},\n      \"LanguageCodeControl\": {},\n      \"Name\": {},\n      \"RemixSettings\": {},\n      \"StreamName\": {}\n    }\n  ],\n  \"AvailBlanking\": {},\n  \"AvailConfiguration\": {},\n  \"BlackoutSlate\": {},\n  \"CaptionDescriptions\": {},\n  \"FeatureActivations\": {},\n  \"GlobalConfiguration\": {},\n  \"MotionGraphicsConfiguration\": {},\n  \"NielsenConfiguration\": {},\n  \"OutputGroups\": {},\n  \"TimecodeConfig\": {},\n  \"VideoDescriptions\": {}\n}",
			"description": "Encoder Settings",
			"routing": {
				"send": {
					"property": "encoderSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Input Attachments",
			"name": "inputAttachments",
			"type": "json",
			"default": "[\n  {\n    \"AutomaticInputFailoverSettings\": {\n      \"ErrorClearTimeMsec\": {},\n      \"FailoverConditions\": {},\n      \"InputPreference\": {},\n      \"SecondaryInputId\": {}\n    },\n    \"InputAttachmentName\": {},\n    \"InputId\": {},\n    \"InputSettings\": {}\n  }\n]",
			"description": "Placeholder documentation for __listOfInputAttachment",
			"routing": {
				"send": {
					"property": "inputAttachments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Input Specification",
			"name": "inputSpecification",
			"type": "json",
			"default": "{\n  \"MaximumBitrate\": {},\n  \"Resolution\": {}\n}",
			"description": "Placeholder documentation for InputSpecification",
			"routing": {
				"send": {
					"property": "inputSpecification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Log Level",
			"name": "logLevel",
			"type": "options",
			"default": "ERROR",
			"description": "The log level the user wants for their channel.",
			"options": [
				{
					"name": "ERROR",
					"value": "ERROR"
				},
				{
					"name": "WARNING",
					"value": "WARNING"
				},
				{
					"name": "INFO",
					"value": "INFO"
				},
				{
					"name": "DEBUG",
					"value": "DEBUG"
				},
				{
					"name": "DISABLED",
					"value": "DISABLED"
				}
			],
			"routing": {
				"send": {
					"property": "logLevel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Maintenance",
			"name": "maintenance",
			"type": "json",
			"default": "{\n  \"MaintenanceStartTime\": {}\n}",
			"description": "Placeholder documentation for MaintenanceCreateSettings",
			"routing": {
				"send": {
					"property": "maintenance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "requestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Reserved",
			"name": "reserved",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "reserved",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Role Arn",
			"name": "roleArn",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "roleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "Placeholder documentation for Tags",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Vpc",
			"name": "vpc",
			"type": "json",
			"default": "{\n  \"PublicAddressAllocationIds\": [\n    null\n  ],\n  \"SecurityGroupIds\": {},\n  \"SubnetIds\": {}\n}",
			"description": "The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n",
			"routing": {
				"send": {
					"property": "vpc",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/channels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channels"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channels"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channels"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channels"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channels"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channels"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/inputs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Input"
					]
				}
			}
		},
		{
			"displayName": "Destinations",
			"name": "destinations",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Placeholder documentation for __listOfInputDestinationRequest",
			"routing": {
				"send": {
					"property": "destinations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Input"
					]
				}
			}
		},
		{
			"displayName": "Input Devices",
			"name": "inputDevices",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Placeholder documentation for __listOfInputDeviceSettings",
			"routing": {
				"send": {
					"property": "inputDevices",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Input"
					]
				}
			}
		},
		{
			"displayName": "Input Security Groups",
			"name": "inputSecurityGroups",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Placeholder documentation for __listOf__string",
			"routing": {
				"send": {
					"property": "inputSecurityGroups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Input"
					]
				}
			}
		},
		{
			"displayName": "Media Connect Flows",
			"name": "mediaConnectFlows",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Placeholder documentation for __listOfMediaConnectFlowRequest",
			"routing": {
				"send": {
					"property": "mediaConnectFlows",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Input"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Input"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "requestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Input"
					]
				}
			}
		},
		{
			"displayName": "Role Arn",
			"name": "roleArn",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "roleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Input"
					]
				}
			}
		},
		{
			"displayName": "Sources",
			"name": "sources",
			"type": "json",
			"default": "[\n  {\n    \"Url\": {},\n    \"Username\": {}\n  }\n]",
			"description": "Placeholder documentation for __listOfInputSourceRequest",
			"routing": {
				"send": {
					"property": "sources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Input"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "Placeholder documentation for Tags",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Input"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "UDP_PUSH",
			"description": "The different types of inputs that AWS Elemental MediaLive supports.",
			"options": [
				{
					"name": "UDP PUSH",
					"value": "UDP_PUSH"
				},
				{
					"name": "RTP PUSH",
					"value": "RTP_PUSH"
				},
				{
					"name": "RTMP PUSH",
					"value": "RTMP_PUSH"
				},
				{
					"name": "RTMP PULL",
					"value": "RTMP_PULL"
				},
				{
					"name": "URL PULL",
					"value": "URL_PULL"
				},
				{
					"name": "MP 4 FILE",
					"value": "MP4_FILE"
				},
				{
					"name": "MEDIACONNECT",
					"value": "MEDIACONNECT"
				},
				{
					"name": "INPUT DEVICE",
					"value": "INPUT_DEVICE"
				},
				{
					"name": "AWS CDI",
					"value": "AWS_CDI"
				},
				{
					"name": "TS FILE",
					"value": "TS_FILE"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Input"
					]
				}
			}
		},
		{
			"displayName": "Vpc",
			"name": "vpc",
			"type": "json",
			"default": "{\n  \"SecurityGroupIds\": [\n    null\n  ],\n  \"SubnetIds\": {}\n}",
			"description": "Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n",
			"routing": {
				"send": {
					"property": "vpc",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Input"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Input"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/inputs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Inputs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Inputs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Inputs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Inputs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Inputs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Inputs"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/inputSecurityGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Input Security Group"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "Placeholder documentation for Tags",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Input Security Group"
					]
				}
			}
		},
		{
			"displayName": "Whitelist Rules",
			"name": "whitelistRules",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Placeholder documentation for __listOfInputWhitelistRuleCidr",
			"routing": {
				"send": {
					"property": "whitelistRules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Input Security Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Input Security Group"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/inputSecurityGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Security Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Security Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Security Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Security Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Security Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Security Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/multiplexes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Multiplex"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Availability Zones",
			"name": "availabilityZones",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Placeholder documentation for __listOf__string",
			"routing": {
				"send": {
					"property": "availabilityZones",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Multiplex"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Multiplex Settings",
			"name": "multiplexSettings",
			"type": "json",
			"default": "{\n  \"TransportStreamBitrate\": {},\n  \"TransportStreamId\": {},\n  \"TransportStreamReservedBitrate\": {}\n}",
			"description": "Contains configuration for a Multiplex event",
			"routing": {
				"send": {
					"property": "multiplexSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Multiplex"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Multiplex"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Request ID",
			"name": "requestId",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "requestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Multiplex"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "Placeholder documentation for Tags",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Multiplex"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Multiplex"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/multiplexes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Multiplexes"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Multiplexes"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token to retrieve the next page of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Multiplexes"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Multiplexes"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Multiplexes"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Multiplexes"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/multiplexes/{multiplexId}/programs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Multiplex Program"
					]
				}
			}
		},
		{
			"displayName": "Multiplex ID",
			"name": "multiplexId",
			"required": true,
			"description": "ID of the multiplex where the program is to be created.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Multiplex Program"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Multiplex Program Settings",
			"name": "multiplexProgramSettings",
			"type": "json",
			"default": "{\n  \"ProgramNumber\": {},\n  \"ServiceDescriptor\": {},\n  \"VideoSettings\": {}\n}",
			"description": "Multiplex Program settings configuration.",
			"routing": {
				"send": {
					"property": "multiplexProgramSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Multiplex Program"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Program Name",
			"name": "programName",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "programName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Multiplex Program"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Request ID",
			"name": "requestId",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "requestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Multiplex Program"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Multiplex Program"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/multiplexes/{multiplexId}/programs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Multiplex Programs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of items to return.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Multiplex Programs"
					]
				}
			}
		},
		{
			"displayName": "Multiplex ID",
			"name": "multiplexId",
			"required": true,
			"description": "The ID of the multiplex that the programs belong to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Multiplex Programs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token to retrieve the next page of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Multiplex Programs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Multiplex Programs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Multiplex Programs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Multiplex Programs"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/inputs/{inputId}/partners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partner Input"
					]
				}
			}
		},
		{
			"displayName": "Input ID",
			"name": "inputId",
			"required": true,
			"description": "Unique ID of the input.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partner Input"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "requestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partner Input"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "Placeholder documentation for Tags",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partner Input"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Partner Input"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/tags/{resource-arn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tags"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resource-arn",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tags"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "Placeholder documentation for Tags",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tags"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/tags/{resource-arn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resource-arn",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "DELETE /prod/channels/{channelId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel"
					]
				}
			}
		},
		{
			"displayName": "Channel ID",
			"name": "channelId",
			"required": true,
			"description": "Unique ID of the channel.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/channels/{channelId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Channel"
					]
				}
			}
		},
		{
			"displayName": "Channel ID",
			"name": "channelId",
			"required": true,
			"description": "channel ID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Channel"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Channel"
					]
				}
			}
		},
		{
			"displayName": "PUT /prod/channels/{channelId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "Channel ID",
			"name": "channelId",
			"required": true,
			"description": "channel ID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "Cdi Input Specification",
			"name": "cdiInputSpecification",
			"type": "json",
			"default": "{}",
			"description": "Placeholder documentation for CdiInputSpecification",
			"routing": {
				"send": {
					"property": "cdiInputSpecification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "Destinations",
			"name": "destinations",
			"type": "json",
			"default": "[\n  {\n    \"MediaPackageSettings\": {},\n    \"MultiplexSettings\": {},\n    \"Settings\": {}\n  }\n]",
			"description": "Placeholder documentation for __listOfOutputDestination",
			"routing": {
				"send": {
					"property": "destinations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "Encoder Settings",
			"name": "encoderSettings",
			"type": "json",
			"default": "{\n  \"AudioDescriptions\": [\n    {\n      \"AudioNormalizationSettings\": {},\n      \"AudioSelectorName\": {},\n      \"AudioType\": {},\n      \"AudioTypeControl\": {},\n      \"AudioWatermarkingSettings\": {},\n      \"CodecSettings\": {},\n      \"LanguageCode\": {},\n      \"LanguageCodeControl\": {},\n      \"Name\": {},\n      \"RemixSettings\": {},\n      \"StreamName\": {}\n    }\n  ],\n  \"AvailBlanking\": {},\n  \"AvailConfiguration\": {},\n  \"BlackoutSlate\": {},\n  \"CaptionDescriptions\": {},\n  \"FeatureActivations\": {},\n  \"GlobalConfiguration\": {},\n  \"MotionGraphicsConfiguration\": {},\n  \"NielsenConfiguration\": {},\n  \"OutputGroups\": {},\n  \"TimecodeConfig\": {},\n  \"VideoDescriptions\": {}\n}",
			"description": "Encoder Settings",
			"routing": {
				"send": {
					"property": "encoderSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "Input Attachments",
			"name": "inputAttachments",
			"type": "json",
			"default": "[\n  {\n    \"AutomaticInputFailoverSettings\": {\n      \"ErrorClearTimeMsec\": {},\n      \"FailoverConditions\": {},\n      \"InputPreference\": {},\n      \"SecondaryInputId\": {}\n    },\n    \"InputAttachmentName\": {},\n    \"InputId\": {},\n    \"InputSettings\": {}\n  }\n]",
			"description": "Placeholder documentation for __listOfInputAttachment",
			"routing": {
				"send": {
					"property": "inputAttachments",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "Input Specification",
			"name": "inputSpecification",
			"type": "json",
			"default": "{\n  \"MaximumBitrate\": {},\n  \"Resolution\": {}\n}",
			"description": "Placeholder documentation for InputSpecification",
			"routing": {
				"send": {
					"property": "inputSpecification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "Log Level",
			"name": "logLevel",
			"type": "options",
			"default": "ERROR",
			"description": "The log level the user wants for their channel.",
			"options": [
				{
					"name": "ERROR",
					"value": "ERROR"
				},
				{
					"name": "WARNING",
					"value": "WARNING"
				},
				{
					"name": "INFO",
					"value": "INFO"
				},
				{
					"name": "DEBUG",
					"value": "DEBUG"
				},
				{
					"name": "DISABLED",
					"value": "DISABLED"
				}
			],
			"routing": {
				"send": {
					"property": "logLevel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "Maintenance",
			"name": "maintenance",
			"type": "json",
			"default": "{\n  \"MaintenanceScheduledDate\": {},\n  \"MaintenanceStartTime\": {}\n}",
			"description": "Placeholder documentation for MaintenanceUpdateSettings",
			"routing": {
				"send": {
					"property": "maintenance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "Role Arn",
			"name": "roleArn",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "roleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "DELETE /prod/inputs/{inputId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Input"
					]
				}
			}
		},
		{
			"displayName": "Input ID",
			"name": "inputId",
			"required": true,
			"description": "Unique ID of the input",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Input"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Input"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/inputs/{inputId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Input"
					]
				}
			}
		},
		{
			"displayName": "Input ID",
			"name": "inputId",
			"required": true,
			"description": "Unique ID of the input",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Input"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Input"
					]
				}
			}
		},
		{
			"displayName": "PUT /prod/inputs/{inputId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input"
					]
				}
			}
		},
		{
			"displayName": "Input ID",
			"name": "inputId",
			"required": true,
			"description": "Unique ID of the input.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input"
					]
				}
			}
		},
		{
			"displayName": "Destinations",
			"name": "destinations",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Placeholder documentation for __listOfInputDestinationRequest",
			"routing": {
				"send": {
					"property": "destinations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input"
					]
				}
			}
		},
		{
			"displayName": "Input Devices",
			"name": "inputDevices",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Placeholder documentation for __listOfInputDeviceRequest",
			"routing": {
				"send": {
					"property": "inputDevices",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input"
					]
				}
			}
		},
		{
			"displayName": "Input Security Groups",
			"name": "inputSecurityGroups",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Placeholder documentation for __listOf__string",
			"routing": {
				"send": {
					"property": "inputSecurityGroups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input"
					]
				}
			}
		},
		{
			"displayName": "Media Connect Flows",
			"name": "mediaConnectFlows",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Placeholder documentation for __listOfMediaConnectFlowRequest",
			"routing": {
				"send": {
					"property": "mediaConnectFlows",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input"
					]
				}
			}
		},
		{
			"displayName": "Role Arn",
			"name": "roleArn",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "roleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input"
					]
				}
			}
		},
		{
			"displayName": "Sources",
			"name": "sources",
			"type": "json",
			"default": "[\n  {\n    \"Url\": {},\n    \"Username\": {}\n  }\n]",
			"description": "Placeholder documentation for __listOfInputSourceRequest",
			"routing": {
				"send": {
					"property": "sources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input"
					]
				}
			}
		},
		{
			"displayName": "DELETE /prod/inputSecurityGroups/{inputSecurityGroupId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Input Security Group"
					]
				}
			}
		},
		{
			"displayName": "Input Security Group ID",
			"name": "inputSecurityGroupId",
			"required": true,
			"description": "The Input Security Group to delete",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Input Security Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Input Security Group"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/inputSecurityGroups/{inputSecurityGroupId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Input Security Group"
					]
				}
			}
		},
		{
			"displayName": "Input Security Group ID",
			"name": "inputSecurityGroupId",
			"required": true,
			"description": "The id of the Input Security Group to describe",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Input Security Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Input Security Group"
					]
				}
			}
		},
		{
			"displayName": "PUT /prod/inputSecurityGroups/{inputSecurityGroupId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input Security Group"
					]
				}
			}
		},
		{
			"displayName": "Input Security Group ID",
			"name": "inputSecurityGroupId",
			"required": true,
			"description": "The id of the Input Security Group to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input Security Group"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "Placeholder documentation for Tags",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input Security Group"
					]
				}
			}
		},
		{
			"displayName": "Whitelist Rules",
			"name": "whitelistRules",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Placeholder documentation for __listOfInputWhitelistRuleCidr",
			"routing": {
				"send": {
					"property": "whitelistRules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input Security Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input Security Group"
					]
				}
			}
		},
		{
			"displayName": "DELETE /prod/multiplexes/{multiplexId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Multiplex"
					]
				}
			}
		},
		{
			"displayName": "Multiplex ID",
			"name": "multiplexId",
			"required": true,
			"description": "The ID of the multiplex.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Multiplex"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Multiplex"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/multiplexes/{multiplexId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Multiplex"
					]
				}
			}
		},
		{
			"displayName": "Multiplex ID",
			"name": "multiplexId",
			"required": true,
			"description": "The ID of the multiplex.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Multiplex"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Multiplex"
					]
				}
			}
		},
		{
			"displayName": "PUT /prod/multiplexes/{multiplexId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Multiplex"
					]
				}
			}
		},
		{
			"displayName": "Multiplex ID",
			"name": "multiplexId",
			"required": true,
			"description": "ID of the multiplex to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Multiplex"
					]
				}
			}
		},
		{
			"displayName": "Multiplex Settings",
			"name": "multiplexSettings",
			"type": "json",
			"default": "{\n  \"TransportStreamBitrate\": {},\n  \"TransportStreamId\": {},\n  \"TransportStreamReservedBitrate\": {}\n}",
			"description": "Contains configuration for a Multiplex event",
			"routing": {
				"send": {
					"property": "multiplexSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Multiplex"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Multiplex"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Multiplex"
					]
				}
			}
		},
		{
			"displayName": "DELETE /prod/multiplexes/{multiplexId}/programs/{programName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Multiplex Program"
					]
				}
			}
		},
		{
			"displayName": "Multiplex ID",
			"name": "multiplexId",
			"required": true,
			"description": "The ID of the multiplex that the program belongs to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Multiplex Program"
					]
				}
			}
		},
		{
			"displayName": "Program Name",
			"name": "programName",
			"required": true,
			"description": "The multiplex program name.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Multiplex Program"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Multiplex Program"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/multiplexes/{multiplexId}/programs/{programName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Multiplex Program"
					]
				}
			}
		},
		{
			"displayName": "Multiplex ID",
			"name": "multiplexId",
			"required": true,
			"description": "The ID of the multiplex that the program belongs to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Multiplex Program"
					]
				}
			}
		},
		{
			"displayName": "Program Name",
			"name": "programName",
			"required": true,
			"description": "The name of the program.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Multiplex Program"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Multiplex Program"
					]
				}
			}
		},
		{
			"displayName": "PUT /prod/multiplexes/{multiplexId}/programs/{programName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Multiplex Program"
					]
				}
			}
		},
		{
			"displayName": "Multiplex ID",
			"name": "multiplexId",
			"required": true,
			"description": "The ID of the multiplex of the program to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Multiplex Program"
					]
				}
			}
		},
		{
			"displayName": "Program Name",
			"name": "programName",
			"required": true,
			"description": "The name of the program to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Multiplex Program"
					]
				}
			}
		},
		{
			"displayName": "Multiplex Program Settings",
			"name": "multiplexProgramSettings",
			"type": "json",
			"default": "{\n  \"ProgramNumber\": {},\n  \"ServiceDescriptor\": {},\n  \"VideoSettings\": {}\n}",
			"description": "Multiplex Program settings configuration.",
			"routing": {
				"send": {
					"property": "multiplexProgramSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Multiplex Program"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Multiplex Program"
					]
				}
			}
		},
		{
			"displayName": "DELETE /prod/reservations/{reservationId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Reservation"
					]
				}
			}
		},
		{
			"displayName": "Reservation ID",
			"name": "reservationId",
			"required": true,
			"description": "Unique reservation ID, e.g. '1234567'",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Reservation"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Reservation"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/reservations/{reservationId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reservation"
					]
				}
			}
		},
		{
			"displayName": "Reservation ID",
			"name": "reservationId",
			"required": true,
			"description": "Unique reservation ID, e.g. '1234567'",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reservation"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Reservation"
					]
				}
			}
		},
		{
			"displayName": "PUT /prod/reservations/{reservationId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Reservation"
					]
				}
			}
		},
		{
			"displayName": "Reservation ID",
			"name": "reservationId",
			"required": true,
			"description": "Unique reservation ID, e.g. '1234567'",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Reservation"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Reservation"
					]
				}
			}
		},
		{
			"displayName": "Renewal Settings",
			"name": "renewalSettings",
			"type": "json",
			"default": "{\n  \"RenewalCount\": {}\n}",
			"description": "The Renewal settings for Reservations",
			"routing": {
				"send": {
					"property": "renewalSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Reservation"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Reservation"
					]
				}
			}
		},
		{
			"displayName": "DELETE /prod/tags/{resource-arn}#tagKeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tags"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resource-arn",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tags"
					]
				}
			}
		},
		{
			"displayName": "Tag Keys",
			"name": "tagKeys",
			"required": true,
			"description": "An array of tag keys to delete",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "tagKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tags"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tags"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/inputDevices/{inputDeviceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Input Device"
					]
				}
			}
		},
		{
			"displayName": "Input Device ID",
			"name": "inputDeviceId",
			"required": true,
			"description": "The unique ID of this input device. For example, hd-123456789abcdef.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Input Device"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Input Device"
					]
				}
			}
		},
		{
			"displayName": "PUT /prod/inputDevices/{inputDeviceId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input Device"
					]
				}
			}
		},
		{
			"displayName": "Input Device ID",
			"name": "inputDeviceId",
			"required": true,
			"description": "The unique ID of the input device. For example, hd-123456789abcdef.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input Device"
					]
				}
			}
		},
		{
			"displayName": "Hd Device Settings",
			"name": "hdDeviceSettings",
			"type": "json",
			"default": "{\n  \"MaxBitrate\": {},\n  \"LatencyMs\": {}\n}",
			"description": "Configurable settings for the input device.",
			"routing": {
				"send": {
					"property": "hdDeviceSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input Device"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input Device"
					]
				}
			}
		},
		{
			"displayName": "Uhd Device Settings",
			"name": "uhdDeviceSettings",
			"type": "json",
			"default": "{\n  \"MaxBitrate\": {},\n  \"LatencyMs\": {}\n}",
			"description": "Configurable settings for the input device.",
			"routing": {
				"send": {
					"property": "uhdDeviceSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input Device"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Input Device"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/inputDevices/{inputDeviceId}/thumbnailData#accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Input Device Thumbnail"
					]
				}
			}
		},
		{
			"displayName": "Input Device ID",
			"name": "inputDeviceId",
			"required": true,
			"description": "The unique ID of this input device. For example, hd-123456789abcdef.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Input Device Thumbnail"
					]
				}
			}
		},
		{
			"displayName": "Accept",
			"name": "accept",
			"required": true,
			"description": "The HTTP Accept header. Indicates the requested type for the thumbnail.",
			"default": "image/jpeg",
			"type": "options",
			"options": [
				{
					"name": "Image Jpeg",
					"value": "image/jpeg"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"accept": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Input Device Thumbnail"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Input Device Thumbnail"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/offerings/{offeringId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Offering"
					]
				}
			}
		},
		{
			"displayName": "Offering ID",
			"name": "offeringId",
			"required": true,
			"description": "Unique offering ID, e.g. '87654321'",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Offering"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Offering"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/inputDeviceTransfers#transferType",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Device Transfers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Device Transfers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Device Transfers"
					]
				}
			}
		},
		{
			"displayName": "Transfer Type",
			"name": "transferType",
			"required": true,
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "transferType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Device Transfers"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Device Transfers"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Device Transfers"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Device Transfers"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/inputDevices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Devices"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Devices"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Devices"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Devices"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Devices"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Input Devices"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/offerings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Channel Class",
			"name": "channelClass",
			"description": "Filter by channel class, 'STANDARD' or 'SINGLE_PIPELINE'\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "channelClass",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Channel Configuration",
			"name": "channelConfiguration",
			"description": "Filter to offerings that match the configuration of an existing channel, e.g. '2345678' (a channel ID)\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "channelConfiguration",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Codec",
			"name": "codec",
			"description": "Filter by codec, 'AVC', 'HEVC', 'MPEG2', 'AUDIO', or 'LINK'",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "codec",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Duration",
			"name": "duration",
			"description": "Filter by offering duration, e.g. '12'",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "duration",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Maximum Bitrate",
			"name": "maximumBitrate",
			"description": "Filter by bitrate, 'MAX_10_MBPS', 'MAX_20_MBPS', or 'MAX_50_MBPS'\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maximumBitrate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Maximum Framerate",
			"name": "maximumFramerate",
			"description": "Filter by framerate, 'MAX_30_FPS' or 'MAX_60_FPS'",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maximumFramerate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Resolution",
			"name": "resolution",
			"description": "Filter by resolution, 'SD', 'HD', 'FHD', or 'UHD'",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "resolution",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Resource Type",
			"name": "resourceType",
			"description": "Filter by resource type, 'INPUT', 'OUTPUT', 'MULTIPLEX', or 'CHANNEL'",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "resourceType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Special Feature",
			"name": "specialFeature",
			"description": "Filter by special feature, 'ADVANCED_AUDIO' or 'AUDIO_NORMALIZATION'\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "specialFeature",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Video Quality",
			"name": "videoQuality",
			"description": "Filter by video quality, 'STANDARD', 'ENHANCED', or 'PREMIUM'\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "videoQuality",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Offerings"
					]
				}
			}
		},
		{
			"displayName": "GET /prod/reservations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "Channel Class",
			"name": "channelClass",
			"description": "Filter by channel class, 'STANDARD' or 'SINGLE_PIPELINE'\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "channelClass",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "Codec",
			"name": "codec",
			"description": "Filter by codec, 'AVC', 'HEVC', 'MPEG2', 'AUDIO', or 'LINK'",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "codec",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "Maximum Bitrate",
			"name": "maximumBitrate",
			"description": "Filter by bitrate, 'MAX_10_MBPS', 'MAX_20_MBPS', or 'MAX_50_MBPS'\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maximumBitrate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "Maximum Framerate",
			"name": "maximumFramerate",
			"description": "Filter by framerate, 'MAX_30_FPS' or 'MAX_60_FPS'",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "maximumFramerate",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "Resolution",
			"name": "resolution",
			"description": "Filter by resolution, 'SD', 'HD', 'FHD', or 'UHD'",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "resolution",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "Resource Type",
			"name": "resourceType",
			"description": "Filter by resource type, 'INPUT', 'OUTPUT', 'MULTIPLEX', or 'CHANNEL'",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "resourceType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "Special Feature",
			"name": "specialFeature",
			"description": "Filter by special feature, 'ADVANCED_AUDIO' or 'AUDIO_NORMALIZATION'\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "specialFeature",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "Video Quality",
			"name": "videoQuality",
			"description": "Filter by video quality, 'STANDARD', 'ENHANCED', or 'PREMIUM'\n",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "videoQuality",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Reservations"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/offerings/{offeringId}/purchase",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"displayName": "Offering ID",
			"name": "offeringId",
			"required": true,
			"description": "Offering to purchase, e.g. '87654321'",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Count",
			"name": "count",
			"type": "number",
			"default": 0,
			"description": "Placeholder documentation for __integerMin1",
			"routing": {
				"send": {
					"property": "count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"displayName": "Renewal Settings",
			"name": "renewalSettings",
			"type": "json",
			"default": "{\n  \"RenewalCount\": {}\n}",
			"description": "The Renewal settings for Reservations",
			"routing": {
				"send": {
					"property": "renewalSettings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"displayName": "Request ID",
			"name": "requestId",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "requestId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "start",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "{}",
			"description": "Placeholder documentation for Tags",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Purchase Offering"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/inputDevices/{inputDeviceId}/reboot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Input Device"
					]
				}
			}
		},
		{
			"displayName": "Input Device ID",
			"name": "inputDeviceId",
			"required": true,
			"description": "The unique ID of the input device to reboot. For example, hd-123456789abcdef.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Input Device"
					]
				}
			}
		},
		{
			"displayName": "Force",
			"name": "force",
			"type": "options",
			"default": "NO",
			"description": "Whether or not to force reboot the input device.",
			"options": [
				{
					"name": "NO",
					"value": "NO"
				},
				{
					"name": "YES",
					"value": "YES"
				}
			],
			"routing": {
				"send": {
					"property": "force",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Input Device"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reboot Input Device"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/inputDevices/{inputDeviceId}/reject",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reject Input Device Transfer"
					]
				}
			}
		},
		{
			"displayName": "Input Device ID",
			"name": "inputDeviceId",
			"required": true,
			"description": "The unique ID of the input device to reject. For example, hd-123456789abcdef.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reject Input Device Transfer"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reject Input Device Transfer"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/channels/{channelId}/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Channel"
					]
				}
			}
		},
		{
			"displayName": "Channel ID",
			"name": "channelId",
			"required": true,
			"description": "A request to start a channel",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Channel"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/inputDevices/{inputDeviceId}/startInputDeviceMaintenanceWindow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Input Device Maintenance Window"
					]
				}
			}
		},
		{
			"displayName": "Input Device ID",
			"name": "inputDeviceId",
			"required": true,
			"description": "The unique ID of the input device to start a maintenance window for. For example, hd-123456789abcdef.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Input Device Maintenance Window"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Input Device Maintenance Window"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/multiplexes/{multiplexId}/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Multiplex"
					]
				}
			}
		},
		{
			"displayName": "Multiplex ID",
			"name": "multiplexId",
			"required": true,
			"description": "The ID of the multiplex.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Multiplex"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Multiplex"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/channels/{channelId}/stop",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Channel"
					]
				}
			}
		},
		{
			"displayName": "Channel ID",
			"name": "channelId",
			"required": true,
			"description": "A request to stop a running channel",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Channel"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/multiplexes/{multiplexId}/stop",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Multiplex"
					]
				}
			}
		},
		{
			"displayName": "Multiplex ID",
			"name": "multiplexId",
			"required": true,
			"description": "The ID of the multiplex.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Multiplex"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Stop Multiplex"
					]
				}
			}
		},
		{
			"displayName": "POST /prod/inputDevices/{inputDeviceId}/transfer",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Transfer Input Device"
					]
				}
			}
		},
		{
			"displayName": "Input Device ID",
			"name": "inputDeviceId",
			"required": true,
			"description": "The unique ID of this input device. For example, hd-123456789abcdef.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Transfer Input Device"
					]
				}
			}
		},
		{
			"displayName": "Target Customer ID",
			"name": "targetCustomerId",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "targetCustomerId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Transfer Input Device"
					]
				}
			}
		},
		{
			"displayName": "Target Region",
			"name": "targetRegion",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "targetRegion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Transfer Input Device"
					]
				}
			}
		},
		{
			"displayName": "Transfer Message",
			"name": "transferMessage",
			"type": "string",
			"default": "",
			"description": "Placeholder documentation for __string",
			"routing": {
				"send": {
					"property": "transferMessage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Transfer Input Device"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Transfer Input Device"
					]
				}
			}
		},
		{
			"displayName": "PUT /prod/channels/{channelId}/channelClass",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel Class"
					]
				}
			}
		},
		{
			"displayName": "Channel ID",
			"name": "channelId",
			"required": true,
			"description": "Channel Id of the channel whose class should be updated.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel Class"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Channel Class",
			"name": "channelClass",
			"type": "options",
			"default": "STANDARD",
			"description": "A standard channel has two encoding pipelines and a single pipeline channel only has one.",
			"options": [
				{
					"name": "STANDARD",
					"value": "STANDARD"
				},
				{
					"name": "SINGLE PIPELINE",
					"value": "SINGLE_PIPELINE"
				}
			],
			"routing": {
				"send": {
					"property": "channelClass",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel Class"
					]
				}
			}
		},
		{
			"displayName": "Destinations",
			"name": "destinations",
			"type": "json",
			"default": "[\n  {\n    \"MediaPackageSettings\": {},\n    \"MultiplexSettings\": {},\n    \"Settings\": {}\n  }\n]",
			"description": "Placeholder documentation for __listOfOutputDestination",
			"routing": {
				"send": {
					"property": "destinations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel Class"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel Class"
					]
				}
			}
		},
];
